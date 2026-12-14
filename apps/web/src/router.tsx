import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/app-layout";
import AuthLayout from "./layouts/auth-layout";
import RequireSession from "./layouts/require-session";
import { loadAuthSettings } from "./lib/auth-client";
import AuthPage from "./pages/auth";
import DemoPage from "./pages/demo";
import Home from "./pages/home";
import GamePage from "./pages/game";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/demo", element: <DemoPage /> },
      {
        id: "auth",
        element: <AuthLayout />,
        loader: loadAuthSettings,
        hydrateFallbackElement: (
          <p role="status" className="p-6">
            Loading…
          </p>
        ),
        children: [
          { path: "/sign-in", element: <AuthPage mode="signIn" /> },
          { path: "/sign-up", element: <AuthPage mode="signUp" /> },
          { path: "/forgot-password", element: <AuthPage mode="forgot" /> },
          { path: "/reset-password", element: <AuthPage mode="reset" /> },
        ],
      },
      {
        element: <RequireSession />,
        children: [{ path: "/game/:gameId", element: <GamePage /> }],
      },
    ],
  },
]);
