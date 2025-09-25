import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/Mainlayout.jsx";
import Home from "../pages/Home.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import NotFound from "../pages/NotFound.jsx";
import AddActivity from "../pages/AddActivity.jsx";
import Activities from "../pages/Activities.jsx";
import UpdateActivity from "../pages/UpdateActivity.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      { path: "addactivity", element: <AddActivity /> },
      { path: "activities", element: <Activities /> },
      {
        path: "update/:id",
        element: <UpdateActivity />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
