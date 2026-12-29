import { useState, useContext } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

import { AuthContext } from "../contexts/AuthContext";

import styles from "./LoginForm.module.css";

function LoginForm() {
    const authContext = useContext(AuthContext);
    const [credentials, setCredentials] = useState({"email": "", "masterPassword": ""});
    
    function updateCredentials(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.currentTarget;
        setCredentials({...credentials, [name]: value});
    }

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(credentials);
        authContext?.login(credentials.email, credentials.masterPassword);
    }

    return (
        <form onSubmit={submit} className={styles["login-form"]}>
            <div className={styles["login-field"]}>
                <label className={styles["login-label"]}>Email</label>
                <input className={styles["login-input"]} name="email" type="text" onChange={updateCredentials}></input>
            </div>
            <div className={styles["login-field"]}>
                <label className={styles["login-label"]}>Master Password</label>
                <input className={styles["login-input"]} name="masterPassword" type="password" onChange={updateCredentials}></input>
            </div>
            <button className={styles["login-button"]} type="submit">Login</button>
        </form>
    );
}

export default LoginForm;