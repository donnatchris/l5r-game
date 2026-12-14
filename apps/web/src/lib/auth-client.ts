import { createAuthClient } from "better-auth/react";
import type { LoaderFunctionArgs } from "react-router-dom";

export const authClient = createAuthClient();

type AuthSettings = {
  google: boolean;
  discord: boolean;
  passwordReset: boolean;
};

export async function loadAuthSettings({ request }: LoaderFunctionArgs) {
  try {
    const response = await fetch("/api/auth-settings", {
      signal: request.signal,
    });
    if (response.ok) return (await response.json()) as AuthSettings;
  } catch {
    return null;
  }
  return null;
}
