import axios from "axios";

export const api = axios.create({
    baseURL: "http://ooh-app.test", // Set your Laravel API base URL
    withCredentials: true, // Required for sending the CSRF cookie
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});
