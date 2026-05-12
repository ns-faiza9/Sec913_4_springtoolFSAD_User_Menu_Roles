export const apibaseurl = "http://localhost:8000";
export const imgurl = import.meta.env.BASE_URL;
export function callApi(reqMethod, apiUrl, jsonData, formData, responseHandler, jwtToken = "") {
    const headers = {};
    if (jsonData) headers["Content-Type"] = "application/json";
    if (jwtToken) headers["Token"] = jwtToken;

    const options = {
        method: reqMethod,
        headers: headers,
        body: jsonData ? JSON.stringify(jsonData) : formData ? formData : undefined
    };

    fetch(apiUrl, options)
        .then(async (res) => {
            const contentType = res.headers.get("content-type") || "";
            let data = null;
            let text = null;

            if (res.status !== 204) {
                if (contentType.includes("application/json")) {
                    try {
                        data = await res.json();
                    } catch (err) {
                        console.warn("Failed to parse JSON response", err);
                    }
                }
                if (data === null) {
                    try {
                        text = await res.text();
                    } catch (err) {
                        console.warn("Failed to read text response", err);
                    }
                }
            }

            if (Array.isArray(data)) {
                return { code: res.status, data, text };
            }

            if (data && typeof data === "object") {
                if (!Object.prototype.hasOwnProperty.call(data, "code")) {
                    data.code = res.status;
                }
                return { ...data, text };
            }

            return { code: res.status, data, text };
        })
        .then((data) => responseHandler(data))
        .catch((err) => {
            console.error(err);
            responseHandler({ code: 500, message: "Server unreachable" });
        });
}