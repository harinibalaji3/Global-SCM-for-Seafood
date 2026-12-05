const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const BACKEND_URL = rawUrl.replace(/\/+$/, "");
export const API_BASE_URL = `${BACKEND_URL}/api`;
export const SOCKET_URL = BACKEND_URL;
export const UPLOADS_URL = `${BACKEND_URL}/uploads`;
