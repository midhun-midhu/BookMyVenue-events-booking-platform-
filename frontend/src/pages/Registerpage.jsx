import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // =========================
        // FRONTEND VALIDATION
        // =========================

        if (!formData.username.trim()) {
            setError("Please enter a username.");
            return;
        }

        if (formData.username.trim().length < 3) {
            setError("Username must be at least 3 characters.");
            return;
        }

        if (!formData.email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        if (!formData.password) {
            setError("Please enter a password.");
            return;
        }

        if (formData.password.length < 4) {
            setError("Password must be at least 4 characters.");
            return;
        }

        if (!confirmPassword) {
            setError("Please confirm your password.");
            return;
        }

        if (formData.password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const data = await registerUser({
                username: formData.username.trim(),
                email: formData.email.trim(),
                password: formData.password,
            });

            console.log("REGISTRATION SUCCESS:", data);

            setSuccess(
                "Registration successful! Redirecting you to login..."
            );

            // Clear form
            setFormData({
                username: "",
                email: "",
                password: "",
            });

            setConfirmPassword("");

            // Redirect to login
            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (error) {
            console.error(
                "REGISTRATION ERROR:",
                error.response?.data
            );

            const backendError = error.response?.data;

            if (backendError) {
                const message =
                    backendError.username?.[0] ||
                    backendError.email?.[0] ||
                    backendError.password?.[0] ||
                    backendError.detail ||
                    backendError.error ||
                    "Registration failed. Please check your details.";

                setError(message);
            } else {
                setError(
                    "Unable to connect to the server. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">

            <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">

                <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-200">

                    <div className="grid md:grid-cols-2">

                        {/* =========================
                            LEFT SIDE
                        ========================== */}

                        <div className="relative hidden min-h-[680px] overflow-hidden bg-gray-950 md:flex">

                            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-yellow-400/20 blur-3xl" />

                            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

                            <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-12">

                                {/* Logo */}
                                <div>
                                    <Link to="/">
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

                                {/* Content */}
                                <div className="max-w-md">

                                    <div className="mb-6 inline-flex rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                                        Create Your Account
                                    </div>

                                    <h1 className="text-4xl font-black leading-tight text-white lg:text-5xl">
                                        Start planning your
                                        <span className="text-yellow-400">
                                            {" "}perfect event.
                                        </span>
                                    </h1>

                                    <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                                        Create your BookMyVenue account and
                                        discover beautiful venues for your
                                        next celebration.
                                    </p>

                                    {/* Benefits */}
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
                                                Explore amazing venues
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
                                                Book your preferred date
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
                                                Manage everything in one place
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

                        <div className="flex min-h-[680px] flex-col justify-center p-6 sm:p-10 lg:p-12">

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
                                    Create Account
                                </p>

                                <h2 className="text-3xl font-black tracking-tight text-gray-950">
                                    Join BookMyVenue
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    Create your account and start discovering
                                    the right venue for your event.
                                </p>

                            </div>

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

                                {/* Success */}
                                {success && (
                                    <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">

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
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>

                                        <span>{success}</span>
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
                                            placeholder="Choose a username"
                                            autoComplete="username"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                        />

                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Email Address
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
                                                    d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>

                                        </div>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            autoComplete="email"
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
                                            placeholder="Create a password"
                                            autoComplete="new-password"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    (prev) => !prev
                                                )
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

                                    <p className="mt-2 text-xs text-gray-400">
                                        Use at least 8 characters.
                                    </p>
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                                        Confirm Password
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
                                                    d="M9 12l2 2 4-4m5.5 2a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.5 8.5 0 01-7.6-4.7A8.38 8.38 0 013 12a8.38 8.38 0 01.9-3.8 8.5 8.5 0 017.6-4.7 8.5 8.5 0 017.6 4.7 8.38 8.38 0 01.9 3.8z"
                                                />
                                            </svg>

                                        </div>

                                        <input
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            value={confirmPassword}
                                            onChange={(e) => {
                                                setConfirmPassword(
                                                    e.target.value
                                                );
                                                setError("");
                                            }}
                                            placeholder="Confirm your password"
                                            autoComplete="new-password"
                                            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    (prev) => !prev
                                                )
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-800"
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showConfirmPassword ? (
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

                                {/* Register button */}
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

                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            Create Account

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

                            {/* Login */}
                            <div className="mt-7 text-center">

                                <p className="text-sm text-gray-500">
                                    Already have an account?{" "}

                                    <Link
                                        to="/login"
                                        className="font-bold text-gray-950 underline decoration-yellow-400 decoration-2 underline-offset-4 transition hover:text-yellow-600"
                                    >
                                        Login here
                                    </Link>
                                </p>

                            </div>

                            {/* Home */}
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

export default RegisterPage;