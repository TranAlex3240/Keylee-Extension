import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { KeyForm } from "../types"

async function queryFn(form: KeyForm) {
    const response = await chrome.runtime.sendMessage({
        "method": "POST",
        "url": `${import.meta.env.VITE_APP_SERVER}/users/me/keys`,
        "payload": form
    });
    return response;
}

function useCreateKey() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (form: KeyForm) => queryFn(form),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["keysData"] });
        }
    });
}

export default useCreateKey;