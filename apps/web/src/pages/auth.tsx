import { useState, type FormEvent } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useRouteLoaderData,
  useSearchParams,
} from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient, type loadAuthSettings } from "@/lib/auth-client";

const pages = {
  signIn: {
    title: "Sign in",
    action: "Sign in",
    error: "Couldn’t sign in. Check your email and password.",
  },
  signUp: {
    title: "Create an account",
    action: "Create account",
    error: "Couldn’t create your account.",
  },
  forgot: {
    title: "Forgot your password?",
    action: "Send reset link",
    error: "Couldn’t request a reset link.",
  },
  reset: {
    title: "Reset your password",
    action: "Set new password",
    error: "Couldn’t reset your password.",
  },
};

const linkClass = "font-medium text-primary underline underline-offset-4";
const invalidLink = "This reset link is invalid or has expired.";

export default function AuthPage({ mode }: { mode: keyof typeof pages }) {
  const { title, action, error: defaultError } = pages[mode];
  const settings = useRouteLoaderData<typeof loadAuthSettings>("auth");
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const [params] = useSearchParams();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const accountForm = mode === "signIn" || mode === "signUp";
  const newPassword = mode === "signUp" || mode === "reset";
  const token = params.get("token");
  const badLink = mode === "reset" && (!token || params.has("error"));
  const resetUnavailable =
    mode === "forgot" && settings?.passwordReset === false;
  const returnTo =
    typeof state?.returnTo === "string" && /^\/(?![/\\])/.test(state.returnTo)
      ? state.returnTo
      : "/";
  const oauthError =
    accountForm && params.has("error")
      ? "Couldn’t sign in with that provider. Try again or use your email."
      : "";
  const providers = (["google", "discord"] as const).filter(
    (provider) => settings?.[provider],
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "").trim();
    const password = String(fields.get("password") ?? "");
    const name = String(fields.get("name") ?? "").trim();

    setError("");
    if (mode === "signUp" && !name) {
      setError("Enter your name.");
      return;
    }
    if (mode === "reset" && password !== fields.get("confirmPassword")) {
      setError("The passwords don’t match.");
      return;
    }

    setPending(true);
    try {
      const requests = {
        signIn: () => authClient.signIn.email({ email, password }),
        signUp: () => authClient.signUp.email({ name, email, password }),
        forgot: () =>
          authClient.requestPasswordReset({
            email,
            redirectTo: `${window.location.origin}/reset-password`,
          }),
        reset: () =>
          authClient.resetPassword({
            token: token ?? "",
            newPassword: password,
          }),
      };
      const result = await requests[mode]();

      if (result.error) {
        if (result.error.status === 429)
          setError("Too many attempts. Try again in a minute.");
        else if (result.error.code === "INVALID_TOKEN") setError(invalidLink);
        else if (result.error.code === "RESET_PASSWORD_DISABLED")
          setError("Password reset is currently unavailable.");
        else if (result.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL")
          setError("An account already uses this email. Try signing in.");
        else setError(defaultError);
        return;
      }

      if (mode === "forgot") setSent(true);
      else if (mode === "reset")
        navigate("/sign-in", { replace: true, state: { passwordReset: true } });
      else window.location.replace(window.location.origin + returnTo);
    } catch {
      setError("Couldn’t reach the server. Try again.");
    } finally {
      setPending(false);
    }
  }

  async function signInWith(provider: "google" | "discord") {
    setError("");
    setPending(true);
    try {
      const { error } = await authClient.signIn.social({
        provider,
        callbackURL: window.location.origin + returnTo,
        errorCallbackURL: window.location.origin + pathname,
      });
      if (error)
        setError("Couldn’t start sign-in with that provider. Try again.");
    } catch {
      setError("Couldn’t reach the server. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h1 id="auth-title" className="mb-5 text-3xl font-semibold sm:text-4xl">
        {title}
      </h1>
      {mode === "signIn" && state?.passwordReset && (
        <p role="status" className="mb-5 text-sm text-primary">
          Your password has been updated. Sign in with your new password.
        </p>
      )}
      {mode === "forgot" && !sent && !resetUnavailable && (
        <p className="mb-5 text-sm text-muted-foreground">
          Enter your email address and we’ll send you a reset link.
        </p>
      )}
      {sent && (
        <p role="status" className="text-sm">
          If an account exists for that email, you’ll receive a reset link
          shortly.
        </p>
      )}
      {resetUnavailable && (
        <p role="status" className="text-sm">
          Password reset is currently unavailable.
        </p>
      )}
      {badLink && (
        <p role="alert" className="text-sm">
          {invalidLink}{" "}
          <Link to="/forgot-password" className={linkClass}>
            Request a new link
          </Link>
          .
        </p>
      )}

      {!sent && !badLink && !resetUnavailable && (
        <form onSubmit={submit}>
          <fieldset disabled={pending} className="space-y-4">
            {mode === "signUp" && (
              <label className="grid gap-1.5 text-sm font-medium">
                <span>Name</span>
                <Input
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  required
                  className="h-11"
                />
              </label>
            )}
            {mode !== "reset" && (
              <label className="grid gap-1.5 text-sm font-medium">
                <span>Email address</span>
                <Input
                  name="email"
                  type="email"
                  autoComplete={accountForm ? "username" : "email"}
                  required
                  className="h-11"
                />
              </label>
            )}
            {mode !== "forgot" && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
                  <label htmlFor="password" className="font-medium">
                    {mode === "reset" ? "New password" : "Password"}
                  </label>
                  {mode === "signIn" && (
                    <Link to="/forgot-password" className={linkClass}>
                      Forgot password?
                    </Link>
                  )}
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={
                    newPassword ? "new-password" : "current-password"
                  }
                  minLength={newPassword ? 8 : undefined}
                  maxLength={128}
                  aria-describedby={newPassword ? "password-hint" : undefined}
                  required
                  className="h-11"
                />
                {newPassword && (
                  <p
                    id="password-hint"
                    className="text-xs text-muted-foreground"
                  >
                    Use at least 8 characters.
                  </p>
                )}
              </div>
            )}
            {mode === "reset" && (
              <label className="grid gap-1.5 text-sm font-medium">
                <span>Confirm new password</span>
                <Input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  maxLength={128}
                  required
                  className="h-11"
                />
              </label>
            )}
            {(error || oauthError) && (
              <p role="alert" className="text-sm text-destructive">
                {error || oauthError}
              </p>
            )}
            <Button type="submit" className="h-11 w-full hover:scale-100">
              {pending ? "Please wait…" : action}
            </Button>
          </fieldset>
        </form>
      )}

      {accountForm && providers.length > 0 && (
        <div className="mt-5 grid gap-2 border-t pt-5">
          {providers.map((provider) => (
            <Button
              key={provider}
              variant="outline"
              disabled={pending}
              className="h-11 hover:scale-100"
              onClick={() => void signInWith(provider)}
            >
              Continue with {provider === "google" ? "Google" : "Discord"}
            </Button>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm text-muted-foreground">
        {mode === "signIn" ? (
          <>
            New here?{" "}
            <Link to="/sign-up" state={state} className={linkClass}>
              Create an account
            </Link>
          </>
        ) : mode === "signUp" ? (
          <>
            Already have an account?{" "}
            <Link to="/sign-in" state={state} className={linkClass}>
              Sign in
            </Link>
          </>
        ) : (
          <Link to="/sign-in" className={linkClass}>
            Back to sign in
          </Link>
        )}
      </p>
    </>
  );
}
