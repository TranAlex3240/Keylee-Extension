import useAuth from "../../hooks/useAuth";

import styles from "./LogoutButton.module.css";

import { HiLogout } from "react-icons/hi";

function LogoutButton() {
    const auth = useAuth();

    async function handleLogout() {
        console.log("logging out");
        await auth.logout();
    }

    return (
        <button onClick={handleLogout} className={styles["nav-button"]}>
            <HiLogout size={16}/>
        </button>
    )
}

export default LogoutButton;