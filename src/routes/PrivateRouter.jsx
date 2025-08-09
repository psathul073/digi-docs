import { useEffect, useState } from "react";
import { auth } from '../config/firebase';
import { onAuthStateChanged } from "firebase/auth";
import { Outlet, Navigate } from 'react-router'


const PrivateRouter = () => {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (currentUser) => {

            if (currentUser) {
                setUser(currentUser);
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => unsub();
    }, []);

    if (loading) return null;

    return user ? <Outlet /> : <Navigate to="/otp-auth" />
}

export default PrivateRouter