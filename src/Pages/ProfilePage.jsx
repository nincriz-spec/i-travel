import Profile from "../Components/Profile.jsx";

function ProfilePage({
  saveProfile,
  profileName,
  setProfileName,
  profilePhone,
  setProfilePhone,
  profileEmail,
  profileAddress,
  setProfileAddress,
  profileLoading,
  returnHome,
  message,
}) {
  return (
    <Profile
      saveProfile={saveProfile}
      profileName={profileName}
      setProfileName={setProfileName}
      profilePhone={profilePhone}
      setProfilePhone={setProfilePhone}
      profileEmail={profileEmail}
      profileAddress={profileAddress}
      setProfileAddress={setProfileAddress}
      profileLoading={profileLoading}
      returnHome={returnHome}
      message={message}
    />
  );
}

export default ProfilePage;