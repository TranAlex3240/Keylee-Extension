import type { Key, PopupPosition } from "../../types";
import { HiDocumentDuplicate, HiDotsVertical } from "react-icons/hi";
import styles from "./KeyCard.module.css";
import type React from "react";
import { useState } from "react";
import CardPopupMenu from "./CardPopupMenu";

interface KeyCardProps {
    keyInfo: Key;
}

function KeyCard({keyInfo}: KeyCardProps) {
    const [position, setPosition] = useState<PopupPosition | null>(null);
    
    async function copyToClipboard() {
        await navigator.clipboard.writeText(keyInfo.password);
    }

    function cardPopupMenu(event: React.MouseEvent<HTMLButtonElement>) {
        const { clientX, clientY } = event;
        setPosition({x: clientX, y: clientY});
    }

    return (
        <div className={styles["card"]}>
            <div className={styles["card-header"]}>
                <div className={styles["key-name"]}>
                    {keyInfo.websiteName}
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
                <div>{keyInfo.username}</div> 
            </div>
            {position ? <CardPopupMenu keyInfo={keyInfo} position={position} setPosition={setPosition}/> : <></>}
        </div>
    );
}

export default KeyCard;