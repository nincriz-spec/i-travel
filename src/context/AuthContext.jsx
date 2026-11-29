import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { supabase } from "../supabase";
import AccountModal from "../Components/AccountModal.jsx";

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

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(formatUser(session?.user));
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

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
    setNextPath(path);
    setAccountType(type);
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
      />
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
