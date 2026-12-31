import { useState, type ChangeEvent } from "react";

function SignupForm() {
    const [credentials, setCredentials] = useState({"email": "", "masterPassword": "", "confirmMasterPassword": ""});

    function submit() {
        
    }

    function updateCredentials(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.currentTarget;
        setCredentials({...credentials, [name]: value});
    }

    return (
        <form onSubmit={submit}>
            <div>
                <label>Email</label>
                <input name="email" type="text" onChange={updateCredentials}></input>
            </div>
            <div>
                <label>Master Password</label>
                <input name="masterPassword" type="password" onChange={updateCredentials}></input>
            </div>
            <div>
                <label>Confirm Master Password</label>
                <input name="confirmMasterPassword" type="password" onChange={updateCredentials}></input>
            </div>
            <button type="submit">Signup</button>
        </form>
    );
}

export default SignupForm;