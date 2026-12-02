import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { supabase } from "../supabase";
import AccountModal from "../Components/AccountModal.jsx";
import { startPartnerClickTracking } from "../partnerClicks.js";
import { getStoredReferral, clearStoredReferral } from "../referral.js";

// Shares the logged-in user with every page and component, so nothing
// has to pass it down as props. Also owns the login / sign-up window.
// Use it anywhere with:  const { user, openAccount } = useAuth();

const AuthContext = createContext(null);

function formatUser(user) {
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    name:
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "Traveler",
  };
}

export function AuthProvider({ children }) {
  const [, navigate] = useLocation();

  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Short message shown on the home page (for example after logging out).
  const [flashMessage, setFlashMessage] = useState("");
  const flashTimer = useRef(null);

  // Login / sign-up window
  const [accountType, setAccountType] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPassword, setAccountPassword] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [nextPath, setNextPath] = useState("");

  // Forgot password: a code is emailed, then the visitor picks a new password.
  const [resetCode, setResetCode] = useState("");
  const [resetCodeSent, setResetCodeSent] = useState(false);
  // True when the visitor arrived from the reset link in the email
  // (they are already verified, so they only need a new password).
  const [resetByLink, setResetByLink] = useState(false);

  // Check the current Supabase login session and follow any changes.
  useEffect(() => {
    let mounted = true;

    async function checkLogin() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Unable to check login session:", error);
      }

      if (mounted) {
        setUser(formatUser(data?.session?.user));
        setAuthReady(true);
      }
    }

    checkLogin();

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      setUser(formatUser(session?.user));

      // Opened the reset link from the email: ask for a new password.
      if (event === "PASSWORD_RECOVERY") {
        setAuthMessage("");
        setAccountPassword("");
        setResetByLink(true);
        setAccountType("Reset password");
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Joining bonuses, checked on every login (the server decides, so this
  // is safe): the welcome bonus for the first 34 members, and the gift for
  // joining with a friend's invite link.
  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    async function claimBonuses() {
      const messages = [];

      const welcome = await supabase.rpc("claim_welcome_bonus");
      if (!welcome.error && welcome.data > 0) {
        messages.push("🎉 Welcome to iTravel! 1,000 bonus points (₱100) have been added to your Rewards.");
      }

      const invite = await supabase.rpc("claim_referral", { p_code: getStoredReferral() });
      if (!invite.error) {
        if (invite.data === "rewarded" || invite.data === "counted") {
          messages.push("🤝 You joined with a friend's invite: 200 bonus points added.");
        }
        // Keep the code until the email is confirmed; otherwise it's used up.
        if (invite.data !== "email not confirmed") clearStoredReferral();
      }

      if (active && messages.length) showFlash(messages.join(" "));
    }

    claimBonuses().catch(() => {});
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // Booking points: tag partner links with a Sub ID while logged in.
  useEffect(() => {
    if (!user?.id) return undefined;
    return startPartnerClickTracking();
  }, [user?.id]);

  // Show a message on the home page for a few seconds.
  function showFlash(text) {
    clearTimeout(flashTimer.current);
    setFlashMessage(text);
    flashTimer.current = setTimeout(() => setFlashMessage(""), 8000);
  }

  // Update the name in the header after the profile is saved.
  function refreshUser(supabaseUser) {
    setUser(formatUser(supabaseUser));
  }

  // Open the login or sign-up window.
  // path is the page to open after logging in (for example "/trips").
  function openAccount(type, path = "") {
    setAuthMessage("");
    setAccountName("");
    setAccountEmail("");
    setAccountPassword("");
    setResetCode("");
    setResetCodeSent(false);
    setResetByLink(false);
    setNextPath(path);
    setAccountType(type);
  }

  // Switch the window to "Forgot password", keeping the email typed so far.
  function openPasswordReset() {
    setAuthMessage("");
    setAccountPassword("");
    setResetCode("");
    setResetCodeSent(false);
    setAccountType("Reset password");
  }

  // Step 1: email a one-time code. The message is the same whether or not
  // the email has an account, so strangers can't check who is registered.
  async function sendResetCode() {
    const { error } = await supabase.auth.resetPasswordForEmail(
      accountEmail.trim(),
      { redirectTo: window.location.origin }
    );

    if (error) {
      setAuthMessage(error.message);
      return;
    }

    setResetCodeSent(true);
    setResetCode("");
    setAuthMessage(
      "If an account exists for this email, we've sent a code. It can take a minute to arrive, so check your spam folder too."
    );
  }

  // Step 2: check the code (skipped when they came from the email link),
  // then save the new password.
  async function resetPassword() {
    if (!resetByLink) {
      const { error: codeError } = await supabase.auth.verifyOtp({
        email: accountEmail.trim(),
        token: resetCode.trim(),
        type: "recovery",
      });

      if (codeError) {
        setAuthMessage("That code is wrong or has expired. Request a new code.");
        return;
      }
    }

    const { data, error } = await supabase.auth.updateUser({
      password: accountPassword,
    });

    if (error) {
      setAuthMessage(error.message);
      return;
    }

    setUser(formatUser(data.user));
    setAccountType("");
    setAccountEmail("");
    setAccountPassword("");
    setResetCode("");
    setResetCodeSent(false);
    setResetByLink(false);
    showFlash("Your password has been changed and you're now logged in.");

    if (nextPath) {
      navigate(nextPath);
    }
    setNextPath("");
  }

  // Go to a members-only page, or ask the visitor to log in first.
  function openProtected(path) {
    if (user) {
      navigate(path);
    } else {
      openAccount("Log in", path);
    }
  }

  function closeAccount() {
    if (accountLoading) return;

    setAccountType("");
    setAuthMessage("");
    setNextPath("");
  }

  async function handleAccount(event) {
    event.preventDefault();

    if (accountLoading) return;

    setAccountLoading(true);
    setAuthMessage("");

    try {
      if (accountType === "Reset password") {
        if (resetCodeSent || resetByLink) {
          await resetPassword();
        } else {
          await sendResetCode();
        }
        return;
      }

      const email = accountEmail.trim();
      let result;

      if (accountType === "Sign up") {
        result = await supabase.auth.signUp({
          email,
          password: accountPassword,
          options: {
            data: {
              full_name: accountName.trim(),
              contact_number: "",
              address: "",
              // Invite code, so the invite still counts if the friend
              // confirms their email on another device.
              referred_by: getStoredReferral() || undefined,
            },
          },
        });
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password: accountPassword,
        });
      }

      if (result.error) {
        setAuthMessage(result.error.message);
        return;
      }

      // With email confirmation on, Supabase returns a user with no
      // identities (and no error) when the email is already registered.
      if (
        accountType === "Sign up" &&
        result.data.user?.identities?.length === 0
      ) {
        setAuthMessage(
          "This email is already registered. Please log in instead."
        );
        return;
      }

      if (accountType === "Sign up" && !result.data.session) {
        setAccountType("");
        setNextPath("");
        showFlash(
          "Your account has been created. Please check your email to confirm your account before logging in."
        );
        return;
      }

      setUser(formatUser(result.data.user));
      setAccountType("");
      setAccountName("");
      setAccountEmail("");
      setAccountPassword("");
      setNextPath("");

      // Take the user to the page they originally wanted.
      if (nextPath) {
        navigate(nextPath);
      }
    } catch (error) {
      console.error("Account request failed:", error);
      setAuthMessage("Unable to connect to Supabase. Please try again.");
    } finally {
      setAccountLoading(false);
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showFlash(error.message);
      return;
    }

    setUser(null);
    navigate("/");
    showFlash("You have logged out successfully.");
  }

  // Checks the current password first, then saves the new one.
  // Returns { success, message } for the Account Settings page to show.
  async function changePassword(currentPassword, newPassword) {
    try {
      const { error: checkError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      });

      if (checkError) {
        return {
          success: false,
          message: "Your current password is incorrect.",
        };
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      return { success: true, message: "Your password has been updated." };
    } catch (error) {
      console.error("Password update failed:", error);
      return {
        success: false,
        message: "Unable to update your password. Please try again.",
      };
    }
  }

  const value = {
    user,
    authReady,
    flashMessage,
    refreshUser,
    openAccount,
    openProtected,
    logout,
    changePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}

      <AccountModal
        accountType={accountType}
        closeAccount={closeAccount}
        handleAccount={handleAccount}
        accountName={accountName}
        setAccountName={setAccountName}
        accountEmail={accountEmail}
        setAccountEmail={setAccountEmail}
        accountPassword={accountPassword}
        setAccountPassword={setAccountPassword}
        accountLoading={accountLoading}
        authMessage={authMessage}
        openPasswordReset={openPasswordReset}
        resetCode={resetCode}
        setResetCode={setResetCode}
        resetCodeSent={resetCodeSent}
        resetByLink={resetByLink}
        requestNewCode={() => {
          setResetCodeSent(false);
          setAuthMessage("");
        }}
        backToLogin={() => openAccount("Log in", nextPath)}
      />
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
