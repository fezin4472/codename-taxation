import {
    SEARCHONLOCALSTORAGE,
    SAVEONLOCALSTORAGE
} from "./localstorage.service";

import md5 from 'js-md5';

export const newUser = (user) => {
    const users = SEARCHONLOCALSTORAGE("users") || [];

    const registeredUser = users.some((u) => u.email === user.email);

    if (registeredUser) {
        throw new Error("USER ALREADY REGISTERED")
    }

    user.password = md5(user.password);
    delete user.confirmPassword;

    user.id = Date.now();
    users.push(user);
    SAVEONLOCALSTORAGE("users", users);
};

export const loginUser = (user) => {
    const users = SEARCHONLOCALSTORAGE("users") || [];

    const foundUser = users.find(
        (u) => u.email === user.email && u.password === md5(user.password),
    );

    if(!foundUser) {
        throw new Error("INVALID EMAIL OR PASSWORD")
    }

    SAVEONLOCALSTORAGE("loggedUser", foundUser.id);
};

export const searchLoggedUser = () => {
    const idLoggedUser = SEARCHONLOCALSTORAGE("loggedUser");
    const allUsers = SEARCHONLOCALSTORAGE("users") || [];

    return (
        allUsers.find(user) => user.id === idLoggedUser || [];
    );
};

export const logoutUser = () => {
    localStorage.removeItem("loggedUser");
};
