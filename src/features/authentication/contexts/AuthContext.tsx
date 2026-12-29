import { createContext, useState } from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { StatusCodes } from "http-status-codes";

interface AuthContextType {
    login: (email: string, masterKey: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (email: string, masterKey: string) => Promise<void>;
    status: () => Promise<StatusCodes>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [ _email, _setEmail ] = useState<string | null>(null);
    const navigate = useNavigate();
     
    async function login(email: string, masterPassword: string): Promise<void> {
        try {
            const response = await chrome.runtime.sendMessage({
                "method": "POST",
                "url": `${import.meta.env.VITE_APP_SERVER}/auth/login`,
                "payload": {
                    "email": email,
                    "masterPassword": masterPassword
                }
            });
            console.log(response);
            switch (response.status) {
                case StatusCodes.OK: navigate("/"); break;
                case StatusCodes.UNAUTHORIZED: navigate("/login"); break;
            }
        } catch (err) {
            navigate("/login")
        }
    }

    async function logout(): Promise<void> {
        try {   
            const response = await chrome.runtime.sendMessage({
                "method": "POST",
                "url": `${import.meta.env.VITE_APP_SERVER}/auth/logout`,
            });
            console.log(response);
            switch (response.status) {
                case StatusCodes.OK: navigate("/login"); break;
                case StatusCodes.UNAUTHORIZED: navigate("/login"); break;
            }
        } catch (err) {
            navigate("/login");
        }
    }

    async function status(): Promise<StatusCodes> {
        try {
             const response = await chrome.runtime.sendMessage({
                "method": "GET",
                "url": `${import.meta.env.VITE_APP_SERVER}/auth/status`
             });
             return response.status;
        } catch (err) {
            return StatusCodes.BAD_REQUEST;
        }
    }

    async function register(email: string, masterKey: string): Promise<void> { 
        try {
            const response = await fetch(`${import.meta.env.VITE_APP_SERVER}/auth/register`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email,
                    masterKey: masterKey,
                    registrationDate: new Date()
                })
            });
            if (response.status === 200) {
                navigate("/login");
            }
        } catch (err) {
            return;
        }
    }
    
    return (
        <AuthContext.Provider value={{ login, logout, register, status }}>
            { children }
        </AuthContext.Provider>
    );
}