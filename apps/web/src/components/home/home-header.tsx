import { useState } from "react";
import { Link } from "react-router-dom";
import { authClient } from "@/lib/auth-client";
import "./home-header.css";

export default function HomeHeader() {
  const { data } = authClient.useSession();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  async function signOut() {
    setSigningOut(true);
    setSignOutError(false);
    try {
      const { error } = await authClient.signOut();
      setSignOutError(Boolean(error));
    } catch {
      setSignOutError(true);
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="jade-header jade-container">
      <Link to="/" className="jade-wordmark" aria-label="Jade Champion home">
        <span className="jade-seal" aria-hidden="true" />
        <span>Jade Champion</span>
      </Link>
      <nav aria-label="Account" className="jade-account">
        {data ? (
          <>
            <span className="jade-player" title={data.user.name}>
              {data.user.name}
            </span>
            <button
              className="jade-action jade-account-outline"
              type="button"
              disabled={signingOut}
              onClick={() => void signOut()}
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </>
        ) : (
          <>
            <Link className="jade-action jade-account-link" to="/sign-in">
              Sign in
            </Link>
            <Link className="jade-action jade-account-outline" to="/sign-up">
              Create an account
            </Link>
          </>
        )}
        {signOutError && (
          <p className="jade-account-error" role="alert">
            Couldn’t sign out. Try again.
          </p>
        )}
      </nav>
    </header>
  );
}
