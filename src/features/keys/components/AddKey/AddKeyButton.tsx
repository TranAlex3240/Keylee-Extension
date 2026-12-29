import { HiPlus } from "react-icons/hi";
import styles from "./AddKeyButton.module.css";
import { useState } from "react";
import AddKeyMenu from "./AddKeyMenu";

function AddKeyButton() {
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    function handleClick() {
        setMenuOpen(true);
    }

    return (
        <>
            <button className={styles["add-button"]} onClick={handleClick}>
                <HiPlus size={32}/>
            </button>
            {menuOpen ? <AddKeyMenu setMenuOpen={setMenuOpen}/> : <></>}
        </>
    );
}

export default AddKeyButton;