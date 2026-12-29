import { useMutation, useQueryClient } from '@tanstack/react-query';

async function queryFn() {
    const response = await chrome.runtime.sendMessage({
        "method": "POST",
        "url": `${import.meta.env.VITE_APP_SERVER}/users/me/keys`
    });
    return response;
}

function useCreateKey() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (keyId: number) => queryFn(keyId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["keysData"] });
        }
    });
}

export default useCreateKey;