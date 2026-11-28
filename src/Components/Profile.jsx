function Profile({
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
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Personal Information</h2>
      <p>Manage your name and contact details.</p>

      <form className="account-form profile-form" onSubmit={saveProfile}>
        <label className="field">
          <span>FULL NAME</span>
          <input
            type="text"
            value={profileName}
            onChange={(event) => setProfileName(event.target.value)}
            maxLength={100}
            autoComplete="name"
            required
          />
        </label>

        <label className="field">
          <span>EMAIL ADDRESS</span>
          <input
            type="email"
            value={profileEmail}
            readOnly
            autoComplete="email"
          />
          <small>Your registered email address cannot be changed here.</small>
        </label>

        <label className="field">
          <span>CONTACT NUMBER</span>
          <input
            type="tel"
            value={profilePhone}
            onChange={(event) => setProfilePhone(event.target.value)}
            maxLength={30}
            autoComplete="tel"
            placeholder="Enter your contact number"
          />
        </label>

        <label className="field">
          <span>ADDRESS</span>
          <textarea
            value={profileAddress}
            onChange={(event) => setProfileAddress(event.target.value)}
            maxLength={500}
            rows={3}
            autoComplete="street-address"
            placeholder="Enter your address"
          />
        </label>

        <button
          className="search-button"
          type="submit"
          disabled={profileLoading}
        >
          {profileLoading ? "Saving..." : "Save Profile"}
        </button>

        <button className="login-link" type="button" onClick={returnHome}>
          Back to Home
        </button>
      </form>

      {message && (
        <p className="status-message" role="status">
          {message}
        </p>
      )}
    </section>
  );
}

export default Profile;