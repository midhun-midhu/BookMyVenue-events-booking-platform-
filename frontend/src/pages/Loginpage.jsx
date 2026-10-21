import { useState } from "react";
import { loginUser } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function LoginPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!formData.username.trim()) {
            setError("Please enter your username.");
            return;
        }

        if (!formData.password) {
            setError("Please enter your password.");
            return;
        }

        try {
            setLoading(true);

            // =========================
            // LOGIN
            // =========================

            const data = await loginUser({
                username: formData.username.trim(),
                password: formData.password,
            });

            // Save JWT tokens
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);

            // Clear previous role flags
            localStorage.removeItem("isAdmin");
            localStorage.removeItem("isOwner");

            // =========================
            // CHECK ADMIN
            // =========================

            try {
                const response = await api.get("owner/admin/profile/");

                console.log("ADMIN:", response.data);

                localStorage.setItem("isAdmin", "true");
                localStorage.removeItem("isOwner");

                navigate("/admin/dashboard");
                return;
            } catch (adminError) {
                console.log(
                    "Not admin:",
                    adminError.response?.status
                );
            }

            // =========================
            // CHECK OWNER
            // =========================

            try {
                const response = await api.get("owner/profile/");

                console.log("OWNER:", response.data);

                localStorage.setItem("isOwner", "true");
                localStorage.removeItem("isAdmin");

                navigate("/owner/dashboard");
                return;
            } catch (ownerError) {
                console.log(
                    "Not owner:",
                    ownerError.response?.status
                );
            }

            // =========================
            // NORMAL USER
            // =========================

            navigate("/");
        } catch (error) {
            console.error("LOGIN ERROR:", error);

            const backendError = error.response?.data;

            setError(
                backendError?.detail ||
                backendError?.non_field_errors?.[0] ||
                backendError?.error ||
                "Invalid username or password."
            );

            // Remove tokens when login/role check fails
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            localStorage.removeItem("isAdmin");
            localStorage.removeItem("isOwner");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Main */}
            <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">

                <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-200">

                    <div className="grid md:grid-cols-2">

                        {/* =========================
                            LEFT SIDE
                        ========================== */}

                        <div className="relative hidden min-h-[620px] overflow-hidden bg-gray-950 md:flex">

                            {/* Decorative circles */}
                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-yellow-400/20 blur-3xl" />
                            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

                            <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-12">

                                {/* Logo */}
                                <div>
                                    <Link
                                        to="/"
                                        className="inline-flex items-center"
                                    >
                                        <div className="text-2xl font-black tracking-tight">
                                            <span className="text-white">
                                                Book
                                            </span>
                                            <span className="text-yellow-400">
                                                MyVenue
                                            </span>
                                        </div>
                                    </Link>

                                    <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-500">
                                        Find • Book • Celebrate
                                    </p>
                                </div>

                                {/* Main message */}
                                <div className="max-w-md">
                                    <div className="mb-6 inline-flex rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                                        Welcome Back
                                    </div>

                                    <h1 className="text-4xl font-black leading-tight text-white lg:text-5xl">
                                        Your perfect venue
                                        <span className="text-yellow-400">
                                            {" "}is waiting.
                                        </span>
                                    </h1>

                                    <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                                        Sign in to discover venues, manage your
                                        bookings, and plan your next
                                        celebration with BookMyVenue.
                                    </p>

                                    {/* Features */}
                                    <div className="mt-8 space-y-4">

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                            </div>

                                            <span className="text-sm font-medium text-gray-300">
                                                Discover great venues
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>

                                            <span className="text-sm font-medium text-gray-300">
                                                Manage your bookings
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M12 8c-2.21 0-4 1.12-4 2.5S9.79 13 12 13s4 1.12 4 2.5S14.21 18 12 18m0-10V5m0 13v1m8-7a8 8 0 11-16 0 8 8 0 0116 0z"
                                                    />
                                                </svg>
                                            </div>

                                            <span className="text-sm font-medium text-gray-300">
                                                Book with confidence
                                            </span>
                                        </div>

                                    </div>
                                </div>

                                <p className="text-xs text-gray-600">
                                    © {new Date().getFullYear()} BookMyVenue
                                </p>
                            </div>
                        </div>

                        {/* =========================
                            RIGHT SIDE
                        ========================== */}

                        <div className="flex min-h-[620px] flex-col justify-center p-6 sm:p-10 lg:p-12">

                            {/* Mobile logo */}
                            <div className="mb-8 text-center md:hidden">
                                <Link to="/">
                                    <div className="text-2xl font-black tracking-tight">
                                        <span className="text-gray-950">
                                            Book
                                        </span>
                                        <span className="text-yellow-500">
                                            MyVenue
                                        </span>
                                    </div>
                                </Link>

                                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                                    Find • Book • Celebrate
                                </p>
                            </div>

                            {/* Heading */}
                            <div className="mb-8">
                                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                    Account Login
                                </p>

                                <h2 className="text-3xl font-black tracking-tight text-gray-950">
                                    Welcome back
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Sign in to continue to your BookMyVenue
                                    account.
                                </p>
                            </div>

                            {/* Form */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >

                                {/* Error */}
                                {error && (
                                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                        <svg
                                            className="mt-0.5 h-5 w-5 flex-shrink-0"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>

                                        <span>{error}</span>
                                    </div>
                                )}

                                {/* Username */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Username
                                    </label>

                                    <div className="relative">
                                        <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                            <svg
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0"
                                                />
                                            </svg>
                                        </div>

                                        <input
                                            type="text"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            placeholder="Enter your username"
                                            autoComplete="username"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Password
                                    </label>

                                    <div className="relative">
                                        <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                            <svg
                                                className="h-5 w-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v2h8z"
                                                />
                                            </svg>
                                        </div>

                                        <input
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            autoComplete="current-password"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword((prev) => !prev)
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-800"
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showPassword ? (
                                                <svg
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-10-7 1.732-4.057 5.522-7 10-7 1.61 0 3.14.376 4.5 1.045M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 6L6 3"
                                                    />
                                                </svg>
                                            ) : (
                                                <svg
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 10 7-1.732 4.057-5.522 7-10 7-4.477 0-8.268-2.943-10-7z"
                                                    />

                                                    <circle
                                                        cx="12"
                                                        cy="12"
                                                        r="3"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Login button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-black text-gray-950 shadow-sm transition hover:bg-yellow-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <svg
                                                className="h-5 w-5 animate-spin"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />

                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>

                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Login

                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M5 12h14M13 6l6 6-6 6"
                                                />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Register */}
                            <div className="mt-7 text-center">
                                <p className="text-sm text-gray-500">
                                    Don't have an account?{" "}
                                    <Link
                                        to="/register"
                                        className="font-bold text-gray-950 underline decoration-yellow-400 decoration-2 underline-offset-4 transition hover:text-yellow-600"
                                    >
                                        Create an account
                                    </Link>
                                </p>
                            </div>

                            {/* Back to home */}
                            <div className="mt-8 text-center">
                                <Link
                                    to="/"
                                    className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 transition hover:text-gray-900"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 19l-7-7 7-7"
                                        />
                                    </svg>

                                    Back to BookMyVenue
                                </Link>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default LoginPage;