import axios from 'axios';
import { auth } from '../config/firebase'

// Default axios config.
const API = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_API_URL || "http://localhost:5000",
    headers: { "Content-Type": "multipart/form-data" },
    withCredentials: true, // Allow cookies & sessions to be sent.
});

// For upload documents.
const addDocFiles = async (formData) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.post('/user/add-doc', formData, {
            headers: { Authorization: `Bearer ${token}` }
        });

        return res.data;

    } catch (error) {
        console.error("Add document files API error:", error);
        return error.response?.data || null;
    }
};
//  For fetch all documents.
const fetchAllDocs = async (pageParam = null, searchTerm) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.get('/user/all-docs', {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                limit: 5,
                lastCreatedAt: pageParam?.createdAt || null,
                lastDocName: pageParam?.docName || null,
                search: searchTerm,
            },
        });

        return res.data;

    } catch (error) {
        console.error("Fetch all docs API error:", error);
        return error.response?.data || null;
    }
};
// For doc to visible public.
const docToPublic = async (docId) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.post('/user/doc-to-public', {}, {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                docId: docId
            },
        });

        return res.data;

    } catch (error) {
        console.error("Doc to public make API error:", error);
        return error.response?.data || null;
    }
};
// For doc to hide public.
const docToPrivate = async (docId) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.patch('/user/doc-to-private', {}, {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                docId
            },
        });

        return res.data;

    } catch (error) {
        console.error("Doc to private make API error:", error);
        return error.response?.data || null;
    }
};
// For document updates.
const docUpdate = async (formData, docId) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.post('/user/doc-update', formData, {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                docId: docId,
            },
        });

        return res.data;

    } catch (error) {
        console.error("Doc update API error:", error);
        return error.response?.data || null;
    }
};
// For document delete.
const docDelete = async (docId) => {
    try {
        const token = await auth.currentUser.getIdToken();

        const res = await API.delete('/user/doc-delete', {
            headers: { Authorization: `Bearer ${token}` },
            params: {
                docId: docId,
            },
        });

        return res.data;

    } catch (error) {
        console.error("Doc delete API error:", error);
        return error.response?.data || null;
    }
};


export { addDocFiles, fetchAllDocs, docToPublic, docToPrivate, docUpdate, docDelete };