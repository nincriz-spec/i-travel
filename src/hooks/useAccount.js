import { useEffect, useState } from "react";
import { supabase } from "../supabase";

// Everything about the logged-in traveller: login and sign-up,
// profile details, country & currency, password and rewards points.
// onLoggedIn(nextView) is called after a successful login.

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

function useAccount({ onLoggedIn }) {
  // Message shown in the home banner and on the account pages
  const [message, setMessage] = useState("");

  // Login / sign-up modal
  const [accountType, setAccountType] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountPassword, setAccountPassword] = useState("");
  const [accountLoading, setAccountLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [pendingView, setPendingView] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Profile information
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [profileCountry, setProfileCountry] = useState("Singapore");
  const [profileCurrency, setProfileCurrency] = useState("SGD");
  const [profileLoading, setProfileLoading] = useState(false);

  // Rewards points (read-only: users can view but never change their points)
  const [rewardsPoints, setRewardsPoints] = useState(0);
  const [rewardsLoading, setRewardsLoading] = useState(false);

  // Check the current Supabase login session and follow any changes.
  useEffect(() => {
    let mounted = true;

    async function checkLogin() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Unable to check login session:", error);
        return;
      }

      if (mounted) {
        setLoggedInUser(formatUser(data.session?.user));
      }
    }

    checkLogin();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setLoggedInUser(formatUser(session?.user));
      }
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  function fillProfile(user) {
    const details = user.user_metadata || {};

    setProfileName(details.full_name || "");
    setProfileEmail(user.email || "");
    setProfilePhone(details.contact_number || "");
    setProfileAddress(details.address || "");
    setProfileCountry(details.country || "Singapore");
    setProfileCurrency(details.currency || "SGD");
  }

  // Load the latest profile details. Returns true when it worked.
  async function loadProfile() {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      setMessage(error.message);
      return false;
    }

    fillProfile(data.user);
    return true;
  }

  // Rewards are stored in the Supabase "rewards" table.
  // Row-level security lets each user read only their own points.
  async function loadRewards() {
    setRewardsLoading(true);

    try {
      const { data, error } = await supabase
        .from("rewards")
        .select("points")
        .maybeSingle();

      if (error) {
        console.error("Unable to load rewards:", error);
        setMessage("Unable to load your rewards points.");
        return;
      }

      // No row yet means the user has not earned any points.
      setRewardsPoints(data?.points ?? 0);
    } catch (error) {
      console.error("Unable to load rewards:", error);
      setMessage("Unable to load your rewards points. Please try again.");
    } finally {
      setRewardsLoading(false);
    }
  }

  async function saveProfile(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: profileName.trim(),
          contact_number: profilePhone.trim(),
          address: profileAddress.trim(),
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setLoggedInUser(formatUser(data.user));
      setMessage("Your profile has been updated.");
    } catch (error) {
      console.error("Profile update failed:", error);
      setMessage("Unable to update your profile. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }

  async function savePreferences(event) {
    event.preventDefault();

    if (profileLoading) return;

    setProfileLoading(true);
    setMessage("");

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          country: profileCountry,
          currency: profileCurrency,
        },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage("Your country and currency have been updated.");
    } catch (error) {
      console.error("Preference update failed:", error);
      setMessage("Unable to save your preferences. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }

  // Checks the current password first, then saves the new one.
  // Returns { success, message } for the Account Settings page to show.
  async function changePassword(currentPassword, newPassword) {
    try {
      const { error: checkError } = await supabase.auth.signInWithPassword({
        email: loggedInUser.email,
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

  // Open the login or sign-up window.
  // nextView is the page to show after logging in (for example "trips").
  function openAccount(type, nextView = "") {
    setMessage("");
    setAuthMessage("");
    setAccountName("");
    setAccountEmail("");
    setAccountPassword("");
    setPendingView(nextView);
    setAccountType(type);
  }

  function closeAccount() {
    if (accountLoading) return;

    setAccountType("");
    setAuthMessage("");
    setPendingView("");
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
              country: "Singapore",
              currency: "SGD",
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
        setPendingView("");
        setMessage(
          "Your account has been created. Please check your email to confirm your account before logging in."
        );
        return;
      }

      const nextView = pendingView;

      setLoggedInUser(formatUser(result.data.user));
      setAccountType("");
      setAccountName("");
      setAccountEmail("");
      setAccountPassword("");
      setPendingView("");

      // Let the app take the user to the page they originally wanted.
      onLoggedIn(nextView);
    } catch (error) {
      console.error("Account request failed:", error);
      setAuthMessage("Unable to connect to Supabase. Please try again.");
    } finally {
      setAccountLoading(false);
    }
  }

  // Returns true when the user was logged out.
  async function logout() {
    setMessage("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return false;
    }

    setLoggedInUser(null);
    setMessage("You have logged out successfully.");
    return true;
  }

  return {
    message,
    setMessage,
    loggedInUser,

    accountType,
    accountName,
    setAccountName,
    accountEmail,
    setAccountEmail,
    accountPassword,
    setAccountPassword,
    accountLoading,
    authMessage,
    openAccount,
    closeAccount,
    handleAccount,
    logout,

    profileName,
    setProfileName,
    profileEmail,
    profilePhone,
    setProfilePhone,
    profileAddress,
    setProfileAddress,
    profileCountry,
    setProfileCountry,
    profileCurrency,
    setProfileCurrency,
    profileLoading,
    loadProfile,
    saveProfile,
    savePreferences,
    changePassword,

    rewardsPoints,
    rewardsLoading,
    loadRewards,
  };
}

export default useAccount;