import { useEffect, useState, useContext } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { StatusCodes } from "http-status-codes";

function ProtectedRoutes() {
    const authContext = useContext(AuthContext);
    const[authenticated, setAuthenticated] = useState<boolean | null>(null);

    if (!authContext) {
        return <></>;
    }

    useEffect(() => {
        const authenticateUser = async () => {
            const status: StatusCodes = await authContext.status();
            console.log(status);
            switch(status) {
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
