import type React from "react";
import { useNavigate } from "react-router-dom";

import styles from "./NavButton.module.css";

interface NavProps {
    Icon: React.ElementType;
    to: string;
}

function NavButton({Icon, to} : NavProps) {
    const navigate = useNavigate();

    function handleNavigate() {
        navigate(to);
    }

    return (
        <button onClick={handleNavigate} className={styles["nav-button"]}>
            <Icon size={16}/>
        </button>
    );
}

export default NavButton;