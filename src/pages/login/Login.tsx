import LoginForm from "../../features/authentication/components/LoginForm/LoginForm";

import styles from "./login.module.css";

function Login() {
    return (
        <div className={styles["login-page"]}>
            <LoginForm/>
        </div>
    );
}

export default Login;