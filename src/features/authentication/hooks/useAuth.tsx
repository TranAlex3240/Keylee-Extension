import { StatusCodes } from "http-status-codes";
import authService from "../api/authService";
import { deriveKey } from "../utils/derivation";
import { useNavigate } from "react-router-dom";

function useAuth() {
    const navigate = useNavigate();

    async function login(email: string, masterPassword: string) {
        const response: Response = await authService.login(email, masterPassword);
        switch (response.status) {
            case StatusCodes.OK:
                const vaultKey: string = (await deriveKey(masterPassword, email)).toBase64();
                await chrome.storage.local.set({"vaultKey": vaultKey});
                navigate("/");
                break;

            case StatusCodes.UNAUTHORIZED: navigate("/login"); break;
        }
    }

    async function logout() {
        const response: Response = await authService.logout();
        switch (response.status) {
            case StatusCodes.OK: 
                await chrome.storage.local.clear();
                navigate("/login"); 
                break;
                
            case StatusCodes.UNAUTHORIZED: navigate("/login"); break;
        }
    }

    async function status() {
        const response: Response = await authService.status();
        switch (response.status) {
            case StatusCodes.UNAUTHORIZED:
                await chrome.storage.local.clear();
                break;
        }
        return response;
    }

    async function register(email: string, masterPassword: string) {
        const response: Response = await authService.register(email, masterPassword);
        switch (response.status) {
            case StatusCodes.CREATED: navigate("/login"); break;
        }
    }

    return { login, logout, status, register };
}

export default useAuth;