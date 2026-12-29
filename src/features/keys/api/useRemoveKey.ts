import { useMutation, useQueryClient } from '@tanstack/react-query';

async function queryFn(keyId: number) {
    const response = await chrome.runtime.sendMessage({
        "method": "DELETE",
        "url": `${import.meta.env.VITE_APP_SERVER}/users/me/keys/${keyId}`
    });
    return response;
}

function useRemoveKey() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (keyId: number) => queryFn(keyId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["keysData"] });
        }
    });
}

export default useRemoveKey;