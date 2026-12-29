import KeyDisplay from "../../features/keys/components/KeyDisplay/KeyDisplay";
import KeyTopbar from "../../features/keys/components/KeyTopbar/KeyTopbar";
import styles from "./Keys.module.css";

function Keys() {
    return (
        <div className={styles["keys-page"]}>
            <KeyTopbar/>
            <KeyDisplay/>
        </div>
    );
}

export default Keys; 