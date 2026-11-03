function Profile({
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
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Personal Information</h2>
      <p>Manage your personal details and travel preferences.</p>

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
          <span>EMAIL ADDRESS</span>
          <input
            type="email"
            value={profileEmail}
            readOnly
            autoComplete="email"
          />
          <small>
            Your registered email address cannot be changed here.
          </small>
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

        <label className="field">
          <span>COUNTRY</span>
          <select
            value={profileCountry}
            onChange={(event) => setProfileCountry(event.target.value)}
          >
            <option value="Singapore">Singapore</option>
            <option value="Philippines">Philippines</option>
            <option value="Malaysia">Malaysia</option>
            <option value="Indonesia">Indonesia</option>
            <option value="Thailand">Thailand</option>
            <option value="Japan">Japan</option>
            <option value="South Korea">South Korea</option>
            <option value="Australia">Australia</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="United States">United States</option>
            <option value="Canada">Canada</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="field">
          <span>PREFERRED CURRENCY</span>
          <select
            value={profileCurrency}
            onChange={(event) => setProfileCurrency(event.target.value)}
          >
            <option value="SGD">SGD — Singapore Dollar</option>
            <option value="PHP">PHP — Philippine Peso</option>
            <option value="USD">USD — US Dollar</option>
            <option value="EUR">EUR — Euro</option>
            <option value="GBP">GBP — British Pound</option>
            <option value="JPY">JPY — Japanese Yen</option>
            <option value="AUD">AUD — Australian Dollar</option>
            <option value="CAD">CAD — Canadian Dollar</option>
            <option value="MYR">MYR — Malaysian Ringgit</option>
            <option value="THB">THB — Thai Baht</option>
          </select>
        </label>

        <label className="field">
          <span>PAYMENT PREFERENCE</span>
          <select
            value={profilePaymentMethod}
            onChange={(event) =>
              setProfilePaymentMethod(event.target.value)
            }
          >
            <option value="">No preference saved</option>
            <option value="Credit card">Credit card</option>
            <option value="Debit card">Debit card</option>
            <option value="Digital wallet">Digital wallet</option>
            <option value="Pay at property">Pay at property</option>
          </select>
          <small>
            This saves your preferred payment type only, not card
            details. Actual payment methods require a secure payment
            provider.
          </small>
        </label>

        <div className="profile-rewards-summary">
          <span>REWARDS POINTS</span>
          <strong>0 points</strong>
          <small>
            Rewards points will be connected to your account when the
            rewards system is implemented.
          </small>
        </div>

        <button
          className="search-button"
          type="submit"
          disabled={profileLoading}
        >
          {profileLoading ? "Saving..." : "Save Profile"}
        </button>

        <button
          className="login-link"
          type="button"
          onClick={returnHome}
        >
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