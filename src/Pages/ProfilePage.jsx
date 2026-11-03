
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
  profileCountry,
  setProfileCountry,
  profileCurrency,
  setProfileCurrency,
  profilePaymentMethod,
  setProfilePaymentMethod,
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
      profileCountry={profileCountry}
      setProfileCountry={setProfileCountry}
      profileCurrency={profileCurrency}
      setProfileCurrency={setProfileCurrency}
      profilePaymentMethod={profilePaymentMethod}
      setProfilePaymentMethod={setProfilePaymentMethod}
      profileLoading={profileLoading}
      returnHome={returnHome}
      message={message}
    />
  );
}

export default ProfilePage;
