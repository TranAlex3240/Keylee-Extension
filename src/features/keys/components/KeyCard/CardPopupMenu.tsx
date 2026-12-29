import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import type { PopupPosition, Key } from "../../types";

import styles from "./CardPopupMenu.module.css"
import useRemoveKey from "../../api/useRemoveKey";

interface CardPopupMenuProps {
    keyInfo: Key;
    position: PopupPosition;
    setPosition: Dispatch<SetStateAction<PopupPosition | null>>;
};

function CardPopupMenu({keyInfo, position, setPosition}: CardPopupMenuProps) {
    const { mutate } = useRemoveKey();
    const menuRef = useRef<HTMLDivElement | null>(null);

    function removeKey() {
        mutate(keyInfo.id)
        setPosition(null);
    }

    useEffect(() => {
        function handleOutsideClick(event: MouseEvent) {
            const currentTarget: EventTarget = event.target!;
            if (menuRef.current && !menuRef.current.contains(currentTarget as Node)) {
                setPosition(null);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [])

    return (
        <div className={styles["popup"]} ref={menuRef} style={{position: "fixed", left: position.x - 75, top: position.y}}>
            <button className={styles["button"]} onClick={removeKey}>Remove</button>
            <button className={styles["button"]}>Edit</button>
        </div>
    );
}

export default CardPopupMenu;