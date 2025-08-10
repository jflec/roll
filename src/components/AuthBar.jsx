import React from "react";
import { getDisplayName } from "../utils/displayName";

export default function AuthBar({
  authLoading,
  user,
  isAnonymous,
  onLogin,
  onLogout,
}) {
  if (authLoading) {
    return (
      <div className="auth-row">
        <span>Checking login…</span>
      </div>
    );
  }

  if (!user) return <div className="auth-row" />;

  const name = getDisplayName(user);

  return (
    <div className="auth-row">
      <span className="user-tag">
        {isAnonymous ? "Playing as Guest" : `Logged in as ${name}`}
      </span>
      {isAnonymous ? (
        <button className="auth-button" onClick={onLogin}>
          Link Google Account
        </button>
      ) : (
        <button className="auth-button" onClick={onLogout}>
          Sign out
        </button>
      )}
    </div>
  );
}
