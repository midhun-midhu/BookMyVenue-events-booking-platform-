import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function AdminProtectedRoute({ children }) {

    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {

        const checkAdmin = async () => {

            try {

                await api.get("owner/admin/profile/");

                setIsAdmin(true);

            } catch (error) {

                console.log(
                    "Admin verification failed:",
                    error.response?.data
                );

                setIsAdmin(false);

            } finally {

                setLoading(false);

            }

        };

        checkAdmin();

    }, []);

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">
                    Checking admin access...
                </p>
            </div>
        );

    }

    if (!isAdmin) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }

    return children;
}

export default AdminProtectedRoute;