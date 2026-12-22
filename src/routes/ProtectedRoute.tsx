
import { useContext, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authContext } from "../contexts/authContext";

type ProtectedRouteProps = {
    children: ReactNode;

};

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isAuthenticated } = useContext(authContext);
    
    return  isAuthenticated ? children : <Navigate to={"/auth/signin"} />;
    
};


