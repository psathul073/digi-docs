import axios from 'axios';

// Default axios config.
const API = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_API_URL || "http://localhost:5000",
    headers: { "Content-Type": "multipart/form-data" },
    withCredentials: true, // Allow cookies & sessions to be sent.
});

// For fetch single public doc image urls.
const fetchDocURLs = async (docId) => {
    try {

        const res = await API.get('/public-user/doc-urls', {
            params: {
               docId
            },
        });

        return res.data;

    } catch (error) {
        console.error("Fetch all docs API error:", error);
        return error.response?.data || null;
    }
};

export { fetchDocURLs }