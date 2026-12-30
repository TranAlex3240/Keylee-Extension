import { useEffect, useRef, useState, type SubmitEvent, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import { encrypt } from "../../../../utilities/encryption";
import styles from "./AddKeyMenu.module.css"
import useCreateKey from "../../api/useCreateKey";

interface AddKeyMenuProps {
    setMenuOpen: Dispatch<SetStateAction<boolean>>;
}

function AddKeyMenu({setMenuOpen}: AddKeyMenuProps) {
    const [form, setForm] = useState({"websiteName": "", "username": "", "password": ""});
    const addMenuRef = useRef<HTMLFormElement | null>(null);
    const { mutate } = useCreateKey();

    function updateCredentials(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.currentTarget;
        setForm({...form, [name]: value});
    }

    async function createKey(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const { vaultKey } = await chrome.storage.local.get("vaultKey");
        const serializedVK: Uint8Array<ArrayBuffer> = Uint8Array.fromBase64(vaultKey as string);
        const encryptedForm = {
            "websiteName": await encrypt(form.websiteName, serializedVK),
            "username" : await encrypt(form.username, serializedVK),
            "password" : await encrypt(form.password, serializedVK)
        }
        mutate(encryptedForm);
        setMenuOpen(false);
    }

    useEffect(() => {
        function handleOutsideClick(event: MouseEvent) {
            const currentTarget: EventTarget = event.target!;
            if (addMenuRef.current && !addMenuRef.current.contains(currentTarget as Node)) {
                setMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [])

    return (
        <div className={styles["background"]}>
            <form ref={addMenuRef} className={styles["form"]} onSubmit={createKey}>
                <div>
                    <label className={styles["label"]}>Website</label>
                    <input className={styles["input"]} name="websiteName" type="text" onChange={updateCredentials}></input>
                </div>
                <div>
                    <label className={styles["label"]}>Username</label>
                    <input className={styles["input"]} name="username" type="text" onChange={updateCredentials}></input>
                </div>
                <div>
                    <label className={styles["label"]}>Password</label>
                    <input className={styles["input"]} name="password" type="text" onChange={updateCredentials}></input>
                </div>
                <button type="submit">Create</button>
            </form>
        </div>
    );
}

export default AddKeyMenu;