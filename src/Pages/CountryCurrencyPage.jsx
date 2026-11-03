
function CountryCurrencyPage({
  profileCountry,
  setProfileCountry,
  profileCurrency,
  setProfileCurrency,
  savePreferences,
  profileLoading,
  returnHome,
  message,
}) {
  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Country & Currency</h2>
      <p>Manage your preferred country and currency for your travels.</p>

      <form className="account-form profile-form" onSubmit={savePreferences}>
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

        <button
          className="search-button"
          type="submit"
          disabled={profileLoading}
        >
          {profileLoading ? "Saving..." : "Save Changes"}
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

export default CountryCurrencyPage;
