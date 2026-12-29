async function getRequest(url) {
	try {
		const response = await fetch(url, {
			credentials: "include"
		});
		return response;
	} catch (error) {
		console.log(error);
	}
}

async function postRequest(url, payload) {
	try {
		const response = await fetch(url, {
			method: "POST",
			credentials: "include",
			headers: {
			"Content-Type": "application/json"
			},
			body: JSON.stringify(payload)
		})
		return response;
	} catch (error) {
		console.log(error);
	}
}

async function deleteRequest(url) {
	try {
		const response = await fetch(url, {
			method: "DELETE",
			credentials: "include"
		})
		return response;
	} catch (error) {
		console.log(error);
	}
}

async function patchRequest(url, payload) {
	try {
		const response = await fetch(url, {
			method: "PATCH",
			credentials: "include",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(payload)
		})
		return response;
	} catch (error) {
		console.log(error);
	}
}

const handlers = {
  GET: (req) => getRequest(req.url),
  POST: (req) => postRequest(req.url, req.payload),
  DELETE: (req) => deleteRequest(req.url),
  PATCH: (req) => patchRequest(req.url, req.payload),
};

async function serializeResponse(response) {
  const body = await response.text(); 

  return {
    ok: response.ok,
    status: response.status,
    statusText: response.statusText,
    url: response.url,
    redirected: response.redirected,
    type: response.type,
    headers: Object.fromEntries(response.headers.entries()),
    body 
  };
}

chrome.runtime.onMessage.addListener(async (request, sender, sendResponse) => {
	const handler = handlers[request.method];
	if (!handler) {
		sendResponse({"status": 400});
	}

	let response;
	try {
		response = await handler(request);
		const data = await serializeResponse(response);
		sendResponse(data);
	} catch (error) {
		console.log(error);
		return false;
	}
	return true;
});