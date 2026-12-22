/* eslint-disable react-refresh/only-export-components */

import axios from "axios";
import { createContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { User } from "../interfaces/user";






type AuthContextProviderProps = {
    children: ReactNode;
};

type AuthContextType = {
    isAuthenticated: boolean;
    setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
    user?: User;
    logout: () => void
};

export const authContext = createContext<AuthContextType>({
    isAuthenticated: false,
    setIsAuthenticated: () => { },
    logout: () => { },
});

export default function AuthContextProvider({ children }
    : AuthContextProviderProps) {

    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem("token"));

    const [user, setUser] = useState<User>();

    function getUserProfile() {
        axios
            .get("https://route-posts.routemisr.com//users/profile-data", {
                headers: {
                    token: localStorage.getItem("token")
                },
            })
            .then((res) => {
                const user: User = res.data.data.user;
                setUser(user);
            })
            .catch((err) => {
                if (err.respons && err.respone.status == 401) {
                    localStorage.removeItem("token");
                    setIsAuthenticated(false);
                }
            })
            .finally(() => { });
    }

    useEffect(() => {
        if (localStorage.getItem("token")) {
            getUserProfile();
        }
    }, [isAuthenticated]);


    function logout() {
        localStorage.getItem("token");
        setIsAuthenticated(false);
        setUser(undefined)
    };

    return (<authContext.Provider value={{ isAuthenticated, setIsAuthenticated, user, logout }}>
        {children}
    </authContext.Provider>
    );
};