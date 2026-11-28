function PaymentMethodsPage({
  profilePaymentMethod,
  setProfilePaymentMethod,
  savePaymentMethod,
  profileLoading,
  returnHome,
  message,
}) {
  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Payment Methods</h2>
      <p>Choose how you prefer to pay for your bookings.</p>

      <form className="account-form profile-form" onSubmit={savePaymentMethod}>
        <label className="field">
          <span>PAYMENT PREFERENCE</span>
          <select
            value={profilePaymentMethod}
            onChange={(event) => setProfilePaymentMethod(event.target.value)}
          >
            <option value="">No preference saved</option>
            <option value="Credit card">Credit card</option>
            <option value="Debit card">Debit card</option>
            <option value="Digital wallet">Digital wallet</option>
            <option value="Pay at property">Pay at property</option>
          </select>
          <small>
            This saves your preferred payment type only, not card details.
            Actual payment methods require a secure payment provider.
          </small>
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

export default PaymentMethodsPage;