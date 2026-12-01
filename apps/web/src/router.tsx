import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/app-layout";
import Test from "./pages/test";
import GamePage from "./pages/game";


export const router = createBrowserRouter([
	{
		path: "/",
		element: <AppLayout />,
		children: [
			{
				path: "/",
				element: <Test />
			},
			{
				path: "/game/:gameId",
				element: <GamePage />
			}
		]
	}
]);