import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../context/AuthContext.jsx";

function AccountSettingsPage() {
  const { user, changePassword } = useAuth();
  const [, navigate] = useLocation();
  const accountEmail = user.email;
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    if (newPassword.length < 8) {
      setMessage("Your new password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Your new passwords do not match.");
      return;
    }

    if (newPassword === currentPassword) {
      setMessage("Your new password must be different from your current one.");
      return;
    }

    setSaving(true);
    setMessage("");

    const result = await changePassword(currentPassword, newPassword);

    setSaving(false);
    setMessage(result.message);

    if (result.success) {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  }

  return (
    <section className="welcome-section account-page">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h2>Account Settings</h2>
      <p>Manage your sign-in details and keep your account secure.</p>

      <form className="account-form profile-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>EMAIL ADDRESS</span>
          <input type="email" value={accountEmail} readOnly />
          <small>Your registered email address cannot be changed here.</small>
        </label>

        <label className="field">
          <span>CURRENT PASSWORD</span>
          <input
            type="password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        <label className="field">
          <span>NEW PASSWORD</span>
          <input
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            autoComplete="new-password"
            minLength={8}
            required
          />
          <small>At least 8 characters.</small>
        </label>

        <label className="field">
          <span>CONFIRM NEW PASSWORD</span>
          <input
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            autoComplete="new-password"
            minLength={8}
            required
          />
        </label>

        <button className="search-button" type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Password"}
        </button>

        <button className="login-link" type="button" onClick={() => navigate("/")}>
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

export default AccountSettingsPage;
