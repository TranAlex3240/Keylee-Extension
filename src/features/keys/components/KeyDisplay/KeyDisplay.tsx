import type { UseQueryResult } from "@tanstack/react-query";
import useGetKeys from "../../api/useGetKeys";
import KeyCard from "../KeyCard/KeyCard";
import type { Key } from "../../types";
import styles from "./KeyDisplay.module.css";

function KeyDisplay() {
    const { data, isStale, refetch }: UseQueryResult<any, Error> = useGetKeys();
    
    if (isStale) {
        refetch();
    }

    if (!data) {
        return <></>;
    }
    

    const keys : Key[] = JSON.parse(data.body);

    console.log(keys);

    return (
        <div className={styles["scrollable-display"]}>
            {keys.map((key: Key) => <KeyCard keyInfo={key}/>)}
        </div>
    );
}

export default KeyDisplay;