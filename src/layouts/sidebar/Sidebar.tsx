import NavButton from "../nav-button/NavButton";
import LogoutButton from "../../features/authentication/components/LogoutButton/LogoutButton";
import { HiHome, HiKey, HiDocumentText, HiCog } from "react-icons/hi";

import styles from "./Sidebar.module.css";

function Sidebar() {
    return (
        <div className={styles.sidebar}> 
            <div className={styles["primary-nav"]}>
                <NavButton Icon={HiHome} to="/"/>
                <NavButton Icon={HiKey} to="/passwords"/>
                <NavButton Icon={HiDocumentText} to="/notes"/>
            </div>
            <div className={styles["secondary-nav"]}>
                <NavButton Icon={HiCog} to="/settings"/>
                <LogoutButton/>
            </div>
            
        </div>
    );
}

export default Sidebar;