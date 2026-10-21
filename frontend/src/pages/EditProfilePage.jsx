import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import api from "../services/api";

function EditProfilePage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch current profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("auth/profile/");

                setFormData({
                    first_name: response.data.first_name || "",
                    last_name: response.data.last_name || "",
                    email: response.data.email || "",
                });
            } catch (err) {
                console.error("Profile fetch error:", err);

                setError(
                    err.response?.data?.detail ||
                    err.response?.data?.error ||
                    "Unable to load your profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setError("");
        setSuccess("");
    };

    // Submit changes
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.first_name.trim()) {
            setError("Please enter your first name.");
            return;
        }

        if (!formData.last_name.trim()) {
            setError("Please enter your last name.");
            return;
        }

        if (!formData.email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        try {
            setSaving(true);

            await api.patch("auth/edit-profile/", {
                first_name: formData.first_name.trim(),
                last_name: formData.last_name.trim(),
                email: formData.email.trim(),
            });

            setSuccess("Your profile has been updated successfully.");

            // Navigate back after a short delay
            setTimeout(() => {
                navigate("/profile");
            }, 1000);

        } catch (err) {
            console.error("Profile update error:", err);

            const backendError = err.response?.data;

            if (backendError) {
                const firstError =
                    backendError.email?.[0] ||
                    backendError.first_name?.[0] ||
                    backendError.last_name?.[0] ||
                    backendError.detail ||
                    backendError.error;

                setError(firstError || "Profile update failed.");
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-gray-50 px-4 py-10 sm:py-14">
                <div className="mx-auto max-w-4xl">

                    {/* Header */}
                    <div className="mb-8">
                        <button
                            type="button"
                            onClick={() => navigate("/profile")}
                            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-900"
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
                            Back to Profile
                        </button>

                        <div>
                            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-yellow-500">
                                Account Settings
                            </p>

                            <h1 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                                Edit Profile
                            </h1>

                            <p className="mt-2 text-sm text-gray-500 sm:text-base">
                                Update your personal information and keep your
                                BookMyVenue profile up to date.
                            </p>
                        </div>
                    </div>

                    {/* Card */}
                    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                        {/* Top dark section */}
                        <div className="bg-gray-950 px-6 py-7 sm:px-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-xl font-black text-gray-950">
                                    U
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-white">
                                        Personal Information
                                    </h2>

                                    <p className="text-sm text-gray-400">
                                        Make changes to your account details.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Form area */}
                        <div className="p-6 sm:p-8">

                            {loading ? (
                                <div className="space-y-6">
                                    <div>
                                        <div className="mb-2 h-4 w-24 animate-pulse rounded bg-gray-200" />
                                        <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
                                    </div>

                                    <div>
                                        <div className="mb-2 h-4 w-24 animate-pulse rounded bg-gray-200" />
                                        <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
                                    </div>

                                    <div>
                                        <div className="mb-2 h-4 w-16 animate-pulse rounded bg-gray-200" />
                                        <div className="h-12 animate-pulse rounded-xl bg-gray-100" />
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>

                                    {/* Error */}
                                    {error && (
                                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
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
                                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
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

                                    <div className="grid gap-5 sm:grid-cols-2">

                                        {/* First Name */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                First Name
                                            </label>

                                            <input
                                                type="text"
                                                name="first_name"
                                                value={formData.first_name}
                                                onChange={handleChange}
                                                placeholder="Enter your first name"
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                            />
                                        </div>

                                        {/* Last Name */}
                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                Last Name
                                            </label>

                                            <input
                                                type="text"
                                                name="last_name"
                                                value={formData.last_name}
                                                onChange={handleChange}
                                                placeholder="Enter your last name"
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="sm:col-span-2">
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
                                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Security note */}
                                    <div className="mt-7 rounded-2xl border border-yellow-100 bg-yellow-50 p-4">
                                        <div className="flex gap-3">
                                            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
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

                                            <div>
                                                <p className="text-sm font-bold text-gray-900">
                                                    Keep your information secure
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-gray-600">
                                                    Your profile information is
                                                    securely stored and can be
                                                    updated whenever needed.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                                        <button
                                            type="button"
                                            onClick={() => navigate("/profile")}
                                            className="rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 text-sm font-black text-gray-950 shadow-sm transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {saving ? (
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

                                                    Saving...
                                                </>
                                            ) : (
                                                <>
                                                    Save Changes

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

                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default EditProfilePage;