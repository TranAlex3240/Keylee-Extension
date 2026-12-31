import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

import useAuth from "../../hooks/useAuth";

import styles from "./LoginForm.module.css";

function LoginForm() {
    const auth = useAuth();
    const [credentials, setCredentials] = useState({"email": "", "masterPassword": ""});
    
    function updateCredentials(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.currentTarget;
        setCredentials({...credentials, [name]: value});
    }

    async function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        await auth.login(credentials.email, credentials.masterPassword);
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