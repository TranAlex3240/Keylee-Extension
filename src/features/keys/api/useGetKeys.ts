import { useQuery } from '@tanstack/react-query';

async function queryFn() {
    const response = await chrome.runtime.sendMessage({
        "method": "GET",
        "url": `${import.meta.env.VITE_APP_SERVER}/users/me/keys`
    });
    return response;
}

function useGetKeys() {
    return useQuery({
        queryKey: ["keysData"],
        queryFn: queryFn,
        refetchInterval: 2_000,
        refetchIntervalInBackground: true
    });
}

export default useGetKeys;