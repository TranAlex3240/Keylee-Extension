import AddKeyButton from "../AddKey/AddKeyButton";
import styles from "./KeyTopbar.module.css";

function KeyTopbar() {
    return (
        <div className={styles["topbar"]}>
            <div className={styles["left-part"]}><input type="text" placeholder="Search"></input></div>
            <div className={styles["right-part"]}><AddKeyButton/></div>
        </div>
    );
}

export default KeyTopbar;