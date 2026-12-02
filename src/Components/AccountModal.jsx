// The login, sign-up and forgot-password window.
import { getStoredReferral } from "../referral.js";

const DESCRIPTIONS = {
  "Log in": "Welcome back. Your next journey awaits.",
  "Sign up": "Create an account to start planning your journeys.",
  "Reset password": "Enter your email and we'll send you a code to reset your password.",
};

function AccountModal({
  accountType,
  closeAccount,
  handleAccount,
  accountName,
  setAccountName,
  accountEmail,
  setAccountEmail,
  accountPassword,
  setAccountPassword,
  accountLoading,
  authMessage,
  openPasswordReset,
  resetCode,
  setResetCode,
  resetCodeSent,
  resetByLink,
  requestNewCode,
  backToLogin,
}) {
  if (!accountType) return null;

  const isReset = accountType === "Reset password";
  // Second step of the reset: by code, or straight from the email link.
  const choosingPassword = isReset && (resetCodeSent || resetByLink);
  const showPassword = !isReset || choosingPassword;

  let buttonText = accountType;
  if (isReset) buttonText = choosingPassword ? "Save new password" : "Send code";

  return (
    <div className="modal-backdrop" onClick={closeAccount}>
      <section
        className="account-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          type="button"
          onClick={closeAccount}
          aria-label="Close"
        >
          ×
        </button>

        <p className="eyebrow">WELCOME TO I TRAVEL</p>
        <h2 id="account-title">
          {resetByLink
            ? "New password"
            : isReset
              ? "Forgot password"
              : accountType}
        </h2>

        <p className="modal-description">
          {resetByLink
            ? "Choose a new password for your account."
            : isReset && resetCodeSent
              ? "Enter the code from your email and choose a new password."
              : DESCRIPTIONS[accountType]}
        </p>

        {accountType === "Sign up" && getStoredReferral() && (
          <p className="invite-note">🤝 You were invited by a friend: you'll get 200 bonus points.</p>
        )}

        <form onSubmit={handleAccount} className="account-form">
          {accountType === "Sign up" && (
            <label className="field">
              <span>YOUR NAME</span>
              <input
                type="text"
                placeholder="Your full name"
                value={accountName}
                onChange={(event) => setAccountName(event.target.value)}
                maxLength={100}
                autoComplete="name"
                required
              />
            </label>
          )}

          {!resetByLink && (
            <label className="field">
              <span>EMAIL ADDRESS</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={accountEmail}
                onChange={(event) => setAccountEmail(event.target.value)}
                autoComplete="email"
                readOnly={isReset && resetCodeSent}
                required
              />
            </label>
          )}

          {isReset && resetCodeSent && (
            <label className="field">
              <span>CODE FROM YOUR EMAIL</span>
              <input
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={resetCode}
                onChange={(event) =>
                  setResetCode(event.target.value.replace(/\D/g, ""))
                }
                minLength={6}
                maxLength={10}
                autoComplete="one-time-code"
                required
              />
            </label>
          )}

          {showPassword && (
            <label className="field">
              <span>{isReset ? "NEW PASSWORD" : "PASSWORD"}</span>
              <input
                type="password"
                placeholder="At least 8 characters"
                value={accountPassword}
                onChange={(event) => setAccountPassword(event.target.value)}
                minLength={8}
                maxLength={72}
                autoComplete={
                  accountType === "Log in" ? "current-password" : "new-password"
                }
                required
              />
            </label>
          )}

          {accountType === "Log in" && (
            <button
              type="button"
              className="account-link"
              onClick={openPasswordReset}
            >
              Forgot password?
            </button>
          )}

          <button
            className="search-button"
            type="submit"
            disabled={accountLoading}
          >
            {accountLoading ? "Please wait..." : buttonText}
          </button>
        </form>

        {authMessage && (
          <p className="account-note" role="status">
            {authMessage}
          </p>
        )}

        {isReset && !resetByLink && (
          <p className="account-links">
            {resetCodeSent && (
              <button type="button" className="account-link" onClick={requestNewCode}>
                Send a new code
              </button>
            )}
            <button type="button" className="account-link" onClick={backToLogin}>
              Back to log in
            </button>
          </p>
        )}

        <p className="account-note">
          Your account is securely managed by Supabase.
        </p>
      </section>
    </div>
  );
}

export default AccountModal;
