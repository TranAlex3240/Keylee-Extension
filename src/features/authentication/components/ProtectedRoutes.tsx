import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { StatusCodes } from "http-status-codes";
import useAuth from "../hooks/useAuth";

function ProtectedRoutes() {
    const auth = useAuth();
    const[authenticated, setAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        const authenticateUser = async () => {
            const response: Response = await auth.status();
            switch(response.status) {
                case StatusCodes.OK: setAuthenticated(true); break;
                case StatusCodes.UNAUTHORIZED: setAuthenticated(false); break;
            }
        }   

        authenticateUser();
    }, [authenticated])

    if (authenticated === null) {
        return <></>;
    }

    return authenticated ? <Outlet/> : <Navigate to="/login"/>;
}

export default ProtectedRoutes;
