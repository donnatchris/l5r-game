import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function RequireSession() {
  const session = authClient.useSession();
  const { pathname, search } = useLocation();

  if (session.isPending) {
    return (
      <p role="status" className="p-6">
        Checking your session…
      </p>
    );
  }

  if (session.error) {
    return (
      <div className="space-y-3 p-6">
        <p role="alert">Couldn’t check your session.</p>
        <Button onClick={() => void session.refetch()}>Try again</Button>
      </div>
    );
  }

  if (!session.data) {
    return (
      <Navigate to="/sign-in" replace state={{ returnTo: pathname + search }} />
    );
  }

  return <Outlet />;
}
