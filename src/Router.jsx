import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import HOMEPAGE from "./pages/HomePage/HomePage";
import VEHCILEREGISTER from "./pages/VehicleRegister/VehicleRegister";
import VEHICLELISTPAGE from "./pages/VehicleListPage/VehicleListPage";
import LOGINPAGE from "./pages/LoginPage/LoginPage";
import USERREGISTER from "./pages/UserRegister/UserRegister";
import VALIDATEAUTHENTICATION from "./ValidateAuthentication";
import USERPROFILE from "./pages/UserProfile/UserProfile";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

const LayoutDefault = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "",
    element: <LayoutDefault />,
    children: [
      {
        path: "/register-u",
        element: <USERREGISTER />,
      },
      {
        path: "/login",
        element: <LOGINPAGE />,
      },
      {
        path: "",
        element: <VALIDATEAUTHENTICATION />,
        children: [
          {
            path: "",
            element: <HOMEPAGE />,
          },
          {
            path: "/register-v/:id?",
            element: <VEHCILEREGISTER />,
          },
          {
            path: "/list",
            element: <VEHICLELISTPAGE />,
          },
          {
            path: "/profile",
            element: <USERPROFILE />,
          },
        ],
      },
    ],
  },
]);

function Router() {
  return <RouterProvider router={router} />;
}

export default Router;
