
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
}) {
  return (
    <>
      {accountType && (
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
            <h2 id="account-title">{accountType}</h2>

            <p className="modal-description">
              {accountType === "Log in"
                ? "Welcome back. Your next journey awaits."
                : "Create an account to start planning your journeys."}
            </p>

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

              <label className="field">
                <span>EMAIL ADDRESS</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={accountEmail}
                  onChange={(event) => setAccountEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </label>

              <label className="field">
                <span>PASSWORD</span>
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={accountPassword}
                  onChange={(event) => setAccountPassword(event.target.value)}
                  minLength={8}
                  maxLength={72}
                  autoComplete={
                    accountType === "Sign up"
                      ? "new-password"
                      : "current-password"
                  }
                  required
                />
              </label>

              <button
                className="search-button"
                type="submit"
                disabled={accountLoading}
              >
                {accountLoading ? "Please wait..." : accountType}
              </button>
            </form>

            {authMessage && (
              <p className="account-note" role="status">
                {authMessage}
              </p>
            )}

            <p className="account-note">
              Your account is securely managed by Supabase.
            </p>
          </section>
        </div>
      )}
    </>
  );
}

export default AccountModal;
