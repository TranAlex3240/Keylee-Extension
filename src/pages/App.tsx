import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoutes from "../features/authentication/components/ProtectedRoutes";
import AppLayout from "../layouts/main-layout/AppLayout";

import Login from "./login/Login";
import Passwords from "./passwords/Passwords";
import Dashboard from "./dashboard/Dashboard";
import Notes from "./notes/Notes";
import Settings from "./settings/Settings";
import { AuthProvider } from "../features/authentication/contexts/AuthContext";

function App() {
    return (
        <HashRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login/>}/>
                    <Route element={<ProtectedRoutes/>}>
                        <Route element={<AppLayout/>}>
                            <Route path="/" element={<Dashboard/>}/>
                            <Route path="/passwords" element={<Passwords/>}/>
                            <Route path="/notes" element={<Notes/>}/>
                            <Route path="/settings" element={<Settings/>}/>
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/login"/>}/>
                </Routes>
            </AuthProvider>
        </HashRouter>
    );
}


export default App;
