import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HOMEPAGE from "./pages/HomePage/HomePage";
import VEHCILEREGISTER from "./pages/VehicleRegister/VehicleRegister";
import VEHICLELISTPAGE from "./pages/VehicleListPage/VehicleListPage";

const router = createBrowserRouter([
    {
        path: "",
        element: <HOMEPAGE />,
    },
    {
        path: "/register",
        element: <VEHCILEREGISTER />,
    },
    {
        path: "/list",
        element: <VEHICLELISTPAGE />,
    },
]);

function Router() {
    return <RouterProvider router={router} />;
}

export default Router;