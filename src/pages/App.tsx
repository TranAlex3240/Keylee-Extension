import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoutes from "../features/authentication/components/ProtectedRoutes";
import AppLayout from "../layouts/main-layout/AppLayout";

import Login from "./login/Login";
import Keys from "./keys/Keys";
import Dashboard from "./dashboard/Dashboard";
import Notes from "./notes/Notes";
import Settings from "./settings/Settings";
import { AuthProvider } from "../features/authentication/contexts/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
    return (
        <HashRouter>
            <AuthProvider>
                <QueryClientProvider client={queryClient}>
                <Routes>
                    <Route path="/login" element={<Login/>}/>
                    <Route element={<ProtectedRoutes/>}>
                        <Route element={<AppLayout/>}>
                            <Route path="/" element={<Dashboard/>}/>
                            <Route path="/passwords" element={<Keys/>}/>
                            <Route path="/notes" element={<Notes/>}/>
                            <Route path="/settings" element={<Settings/>}/>
                        </Route>
                    </Route>
                    <Route path="*" element={<Navigate to="/login"/>}/>
                </Routes>
                </QueryClientProvider>
            </AuthProvider>
        </HashRouter>
    );
}


export default App;
