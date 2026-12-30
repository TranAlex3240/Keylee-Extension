import type { Key, PopupPosition } from "../../types";
import { HiDocumentDuplicate, HiDotsVertical } from "react-icons/hi";
import styles from "./KeyCard.module.css";
import type React from "react";
import { useState, useEffect } from "react";
import CardPopupMenu from "./CardPopupMenu";
import { decrypt } from "../../../../utilities/encryption";

interface KeyCardProps {
    keyInfo: Key;
}

interface DecryptedPayload {
    websiteName: string;
    username: string;
}

function KeyCard({keyInfo}: KeyCardProps) {
    const [position, setPosition] = useState<PopupPosition | null>(null);
    const [decrypted, setDecrypted] = useState<DecryptedPayload | null>(null);
    
    async function copyToClipboard() {
        const { vaultKey } = await chrome.storage.local.get("vaultKey");
        const serializedVK: Uint8Array<ArrayBuffer> = Uint8Array.fromBase64(vaultKey as string);
        await navigator.clipboard.writeText(await decrypt(keyInfo.password, serializedVK));
    }

    function cardPopupMenu(event: React.MouseEvent<HTMLButtonElement>) {
        const { clientX, clientY } = event;
        setPosition({x: clientX, y: clientY});
    }

    useEffect(() => {
        async function decryptPresentation() {
            const { vaultKey } = await chrome.storage.local.get("vaultKey");
            const serializedVK: Uint8Array<ArrayBuffer> = Uint8Array.fromBase64(vaultKey as string);
            const websiteName:string = await decrypt(keyInfo.websiteName, serializedVK);
            const username: string = await decrypt(keyInfo.username, serializedVK);
            setDecrypted({"websiteName": websiteName, "username": username})
        }
        decryptPresentation();
    }, []);

    if (!decrypted) {
        return <></>;
    }
    
    return (
        <div className={styles["card"]}>
            <div className={styles["card-header"]}>
                <div className={styles["key-name"]}>
                    {decrypted!.websiteName}
                </div>
                <div className={styles["card-utils"]}>
                    <button className={styles["button"]} onClick={cardPopupMenu}>
                        <HiDotsVertical/>
                    </button>
                    <button className={styles["button"]} onClick={copyToClipboard}>
                        <HiDocumentDuplicate/>
                    </button>
                </div>
            </div>
            <div className={styles["field"]}>
                <div>{decrypted!.username}</div> 
            </div>
            {position ? <CardPopupMenu keyInfo={keyInfo} position={position} setPosition={setPosition}/> : <></>}
        </div>
    );
}

export default KeyCard;