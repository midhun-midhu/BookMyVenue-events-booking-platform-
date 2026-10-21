import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ChangePasswordPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        current_password: "",
        new_password: "",
        confirm_password: "",
    });

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        // Frontend validation
        if (
            !formData.current_password ||
            !formData.new_password ||
            !formData.confirm_password
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (formData.new_password !== formData.confirm_password) {
            setError("New password and confirm password do not match.");
            return;
        }

        if (formData.new_password.length < 4) {
            setError("New password must be at least 4 characters.");
            return;
        }

        setLoading(true);

        try {
            await api.post(
                "auth/change-password/",
                formData
            );

            // Clear tokens after password change
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            localStorage.removeItem("isOwner");
            localStorage.removeItem("isAdmin");

            navigate("/login", {
                state: {
                    message:
                        "Password changed successfully. Please login again.",
                },
            });

        } catch (error) {
            console.error(
                "Change password error:",
                error.response?.data || error
            );

            const responseData = error.response?.data;

            if (responseData?.error) {
                setError(responseData.error);
            } else if (responseData?.detail) {
                setError(responseData.detail);
            } else {
                setError(
                    "Unable to change password. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    const PasswordIcon = ({ open }) => (
        <button
            type="button"
            onClick={open}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
            {open ? (
                <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.9 10.9 0 0112 5c5 0 8.5 5 8.5 7s-3.5 7-8.5 7a10.8 10.8 0 01-4.1-.8M6.1 8.1C4.4 9.7 3.5 11.3 3.5 12c0 .7.9 2.3 2.6 3.9"
                    />
                </svg>
            ) : (
                <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                    />

                    <circle
                        cx="12"
                        cy="12"
                        r="2.5"
                        strokeWidth="1.8"
                    />
                </svg>
            )}
        </button>
    );

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">

                <div className="mx-auto max-w-2xl">

                    {/* ========================================= */}
                    {/* PAGE HEADER */}
                    {/* ========================================= */}

                    <div className="mb-8 text-center">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                            Account Security
                        </p>

                        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                            Change Password
                        </h1>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
                            Keep your BookMyVenue account secure by
                            regularly updating your password.
                        </p>

                    </div>


                    {/* ========================================= */}
                    {/* CARD */}
                    {/* ========================================= */}

                    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/40">

                        {/* Header */}
                        <div className="relative overflow-hidden bg-gray-950 px-6 py-7 sm:px-8">

                            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-yellow-400/10 blur-2xl"></div>

                            <div className="relative flex items-center gap-4">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">

                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <rect
                                            x="5"
                                            y="10"
                                            width="14"
                                            height="10"
                                            rx="2"
                                            strokeWidth="1.8"
                                        />

                                        <path
                                            d="M8 10V7a4 4 0 018 0v3"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                </div>

                                <div>

                                    <h2 className="text-lg font-bold text-white">
                                        Update your password
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Enter your current password and
                                        choose a new one.
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="p-6 sm:p-8"
                        >

                            {/* Error */}
                            {error && (
                                <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4">

                                    <div className="flex items-start gap-3">

                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-sm font-bold text-red-500">
                                            !
                                        </div>

                                        <p className="text-sm leading-6 text-red-600">
                                            {error}
                                        </p>

                                    </div>

                                </div>
                            )}


                            <div className="space-y-5">

                                {/* ================================= */}
                                {/* CURRENT PASSWORD */}
                                {/* ================================= */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Current Password
                                    </label>

                                    <div className="relative">

                                        <input
                                            type={
                                                showCurrent
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="current_password"
                                            placeholder="Enter current password"
                                            value={
                                                formData.current_password
                                            }
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                        />

                                        <PasswordIcon
                                            open={() =>
                                                setShowCurrent(
                                                    !showCurrent
                                                )
                                            }
                                        />

                                    </div>

                                </div>


                                {/* ================================= */}
                                {/* NEW PASSWORD */}
                                {/* ================================= */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        New Password
                                    </label>

                                    <div className="relative">

                                        <input
                                            type={
                                                showNew
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="new_password"
                                            placeholder="Enter new password"
                                            value={
                                                formData.new_password
                                            }
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                        />

                                        <PasswordIcon
                                            open={() =>
                                                setShowNew(
                                                    !showNew
                                                )
                                            }
                                        />

                                    </div>

                                    <p className="mt-2 text-xs text-gray-400">
                                        Use at least 8 characters for a
                                        stronger password.
                                    </p>

                                </div>


                                {/* ================================= */}
                                {/* CONFIRM PASSWORD */}
                                {/* ================================= */}

                                <div>

                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Confirm New Password
                                    </label>

                                    <div className="relative">

                                        <input
                                            type={
                                                showConfirm
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="confirm_password"
                                            placeholder="Confirm new password"
                                            value={
                                                formData.confirm_password
                                            }
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                        />

                                        <PasswordIcon
                                            open={() =>
                                                setShowConfirm(
                                                    !showConfirm
                                                )
                                            }
                                        />

                                    </div>

                                </div>

                            </div>


                            {/* ================================= */}
                            {/* SECURITY NOTE */}
                            {/* ================================= */}

                            <div className="mt-6 rounded-2xl border border-yellow-100 bg-yellow-50 p-4">

                                <div className="flex items-start gap-3">

                                    <span className="text-lg">
                                        🔒
                                    </span>

                                    <div>

                                        <p className="text-sm font-semibold text-gray-900">
                                            Keep your account secure
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            After changing your password,
                                            you'll need to sign in again with
                                            your new password.
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* ================================= */}
                            {/* BUTTONS */}
                            {/* ================================= */}

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate("/profile")
                                    }
                                    disabled={loading}
                                    className="flex-1 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800 transition hover:border-yellow-300 hover:bg-yellow-50 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Cancel
                                </button>


                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition duration-300 ${
                                        loading
                                            ? "cursor-not-allowed bg-gray-400 text-white"
                                            : "bg-gray-950 text-white hover:bg-yellow-400 hover:text-gray-950"
                                    }`}
                                >

                                    {loading ? (
                                        <>
                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>

                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            Change Password

                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>
                                        </>
                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </main>

            <Footer />
        </>
    );
}

export default ChangePasswordPage;