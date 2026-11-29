import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useAuth } from "../context/AuthContext.jsx";

// Personal Information: name, contact number and address.
// Details are stored in the Supabase user's metadata.

function useProfile() {
  const { refreshUser } = useAuth();

  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileAddress, setProfileAddress] = useState("");
  const [profileLoading, setProfileLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Load the latest details when the page opens.
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      const { data, error } = await supabase.auth.getUser();

      if (!active) return;

      if (error) {
        setMessage(error.message);
        return;
      }

      const details = data.user.user_metadata || {};

      setProfileName(details.full_name || "");
      setProfileEmail(data.user.email || "");
      setProfilePhone(details.contact_number || "");
      setProfileAddress(details.address || "");
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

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

      refreshUser(data.user);
      setMessage("Your profile has been updated.");
    } catch (error) {
      console.error("Profile update failed:", error);
      setMessage("Unable to update your profile. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  }

  return {
    profileName,
    setProfileName,
    profileEmail,
    profilePhone,
    setProfilePhone,
    profileAddress,
    setProfileAddress,
    profileLoading,
    saveProfile,
    message,
  };
}

export default useProfile;
