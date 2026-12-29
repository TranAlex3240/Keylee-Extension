import { useEffect, useRef, useState, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import styles from "./AddKeyMenu.module.css"

interface AddKeyMenuProps {
    setMenuOpen: Dispatch<SetStateAction<boolean>>;

}

function AddKeyMenu({setMenuOpen}: AddKeyMenuProps) {
    const [credentials, setCredentials] = useState({"website": "", "email": "", "password": ""});
    const addMenuRef = useRef<HTMLFormElement | null>(null);

    function updateCredentials(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.currentTarget;
        setCredentials({...credentials, [name]: value});
    }

    function createKey() {
        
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
                    <input className={styles["input"]} name="website" type="text" onChange={updateCredentials}></input>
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