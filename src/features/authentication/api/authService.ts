async function login(email: string, masterPassword: string): Promise<Response> {
    const response: Response = await chrome.runtime.sendMessage({
        "method": "POST",
        "url": `${import.meta.env.VITE_APP_SERVER}/auth/login`,
        "payload": {
            "email": email,
            "masterPassword": masterPassword
        }
    });
    return response;
}

async function logout(): Promise<Response> {
    const response = await chrome.runtime.sendMessage({
        "method": "POST",
        "url": `${import.meta.env.VITE_APP_SERVER}/auth/logout`,
    });
    return response;
}

async function status(): Promise<Response> {
    const response = await chrome.runtime.sendMessage({
        "method": "GET",
        "url": `${import.meta.env.VITE_APP_SERVER}/auth/status`
    });
    return response;
}

async function register(email: string, masterKey: string): Promise<Response> { 
    const response = await fetch(`${import.meta.env.VITE_APP_SERVER}/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email,
            masterKey: masterKey,
            registrationDate: new Date()
        })
    });
    return response;
}

export default { login, logout, status, register };