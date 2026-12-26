import { AuthContext } from "../contexts/AuthContext";

import styles from "./LogoutButton.module.css";
import { useContext } from "react";

import { HiLogout } from "react-icons/hi";

function LogoutButton() {
    const authContext = useContext(AuthContext);

    if (!authContext) {
        return <></>;
    }

    async function handleLogout() {
        console.log("logging out");
        await authContext?.logout();
    }

    return (
        <button onClick={handleLogout} className={styles["nav-button"]}>
            <HiLogout size={16}/>
        </button>
    )
}

export default LogoutButton;