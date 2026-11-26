import { Outlet } from "react-router-dom";
import { searchLoggedUser } from "./services/user.service";

function VALIDATEAUTHENTICATION () {
    const loggedUser = searchLoggedUser();

    if (!loggedUser) {
        window.location.href = "/login"
        return null;
    }

    return (
        <>
            <Outlet />
        </>
    )
}

export default VALIDATEAUTHENTICATION;