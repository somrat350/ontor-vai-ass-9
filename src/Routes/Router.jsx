import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Games from "../Pages/Games";
import PrivetRouter from "./PrivetRouter";
import Profile from "../Pages/Profile";
import Details from "../Pages/Details";
import EditProfile from "../Pages/EditProfile";
import ForgotPassword from "../Pages/ForgotPassword";
import About from "../Pages/About";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/games",
        Component: Games,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/forgot-password",
        Component: ForgotPassword,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/games/:gameId",
        element: (
          <PrivetRouter>
            <Details />
          </PrivetRouter>
        ),
      },
      {
        path: "/profile",
        element: (
          <PrivetRouter>
            <Profile />
          </PrivetRouter>
        ),
      },
      {
        path: "/edit-profile",
        element: (
          <PrivetRouter>
            <EditProfile />
          </PrivetRouter>
        ),
      },
    ],
  },
]);
