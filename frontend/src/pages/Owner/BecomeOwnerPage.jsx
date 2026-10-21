import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../services/api";

function BecomeOwnerPage() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        business_name: "",
        phone: "",
        address: "",
    });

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
        // VALIDATION
        // =========================

        if (!formData.business_name.trim()) {
            setError("Please enter your business name.");
            return;
        }

        if (!formData.phone.trim()) {
            setError("Please enter your phone number.");
            return;
        }

        const phoneRegex = /^[0-9]{10}$/;

        if (!phoneRegex.test(formData.phone.trim())) {
            setError("Please enter a valid 10-digit phone number.");
            return;
        }

        if (!formData.address.trim()) {
            setError("Please enter your business address.");
            return;
        }

        try {
            setLoading(true);

            await api.post("owner/become-owner/", {
                business_name: formData.business_name.trim(),
                phone: formData.phone.trim(),
                address: formData.address.trim(),
            });

            setSuccess(
                "Your owner profile has been created successfully!"
            );

            // Set owner role locally
            localStorage.setItem("isOwner", "true");
            localStorage.removeItem("isAdmin");

            // Redirect after success
            setTimeout(() => {
                navigate("/owner/dashboard");
            }, 1000);

        } catch (error) {
            console.error("BECOME OWNER ERROR:", error);

            const backendError = error.response?.data;

            setError(
                backendError?.message ||
                backendError?.detail ||
                backendError?.business_name?.[0] ||
                backendError?.phone?.[0] ||
                backendError?.address?.[0] ||
                "Unable to create your owner profile. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 sm:py-14">
                <div className="mx-auto max-w-6xl">

                    {/* Page Header */}
                    <div className="mb-8">
                        <button
                            type="button"
                            onClick={() => navigate("/")}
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

                            Back to Home
                        </button>

                        <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-yellow-500">
                            Grow With BookMyVenue
                        </p>

                        <h1 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
                            Become a Venue Owner
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
                            List your venue on BookMyVenue and make it easier
                            for customers to discover and book your space.
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-200">

                        <div className="grid lg:grid-cols-2">

                            {/* =========================
                                LEFT SECTION
                            ========================== */}

                            <div className="relative overflow-hidden bg-gray-950">

                                {/* Decorative shapes */}
                                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-400/15 blur-3xl" />

                                <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />

                                <div className="relative z-10 flex h-full flex-col justify-between p-8 sm:p-10 lg:p-12">

                                    {/* Heading */}
                                    <div>

                                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                                            <span className="h-2 w-2 rounded-full bg-yellow-400" />
                                            Venue Partners
                                        </div>

                                        <h2 className="max-w-md text-3xl font-black leading-tight text-white sm:text-4xl">
                                            Turn your venue into a
                                            <span className="text-yellow-400">
                                                {" "}business opportunity.
                                            </span>
                                        </h2>

                                        <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                                            Join BookMyVenue and connect your
                                            venue with customers looking for
                                            the perfect place for their next
                                            event.
                                        </p>
                                    </div>

                                    {/* Benefits */}
                                    <div className="my-10 space-y-5">

                                        {/* Benefit 1 */}
                                        <div className="flex gap-4">

                                            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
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
                                                        d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2zM8 7h8M8 11h8M8 15h5"
                                                    />
                                                </svg>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-bold text-white">
                                                    Showcase Your Venue
                                                </h3>

                                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                                    Display your venue and its
                                                    details to potential
                                                    customers.
                                                </p>
                                            </div>

                                        </div>

                                        {/* Benefit 2 */}
                                        <div className="flex gap-4">

                                            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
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
                                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                    />
                                                </svg>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-bold text-white">
                                                    Receive Bookings
                                                </h3>

                                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                                    Manage customer booking
                                                    requests from one place.
                                                </p>
                                            </div>

                                        </div>

                                        {/* Benefit 3 */}
                                        <div className="flex gap-4">

                                            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">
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
                                                        d="M12 8c-2.21 0-4 1.12-4 2.5S9.79 13 12 13s4 1.12 4 2.5S14.21 18 12 18m0-10V5m0 13v1m8-7a8 8 0 11-16 0 8 8 0 0116 0z"
                                                    />
                                                </svg>
                                            </div>

                                            <div>
                                                <h3 className="text-sm font-bold text-white">
                                                    Grow Your Business
                                                </h3>

                                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                                    Reach more people who are
                                                    actively searching for
                                                    venues.
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                    {/* Bottom */}
                                    <div className="border-t border-gray-800 pt-6">
                                        <p className="text-xs leading-5 text-gray-600">
                                            Build your venue presence with
                                            BookMyVenue.
                                        </p>
                                    </div>

                                </div>
                            </div>

                            {/* =========================
                                RIGHT SECTION
                            ========================== */}

                            <div className="p-6 sm:p-10 lg:p-12">

                                <div className="mb-8">

                                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                        Owner Registration
                                    </p>

                                    <h2 className="text-3xl font-black tracking-tight text-gray-950">
                                        Tell us about your business
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-gray-500">
                                        Enter your basic business details to
                                        create your venue owner profile.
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

                                    {/* Business Name */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-800">
                                            Business Name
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
                                                        d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 10h.01M12 10h.01M15 10h.01"
                                                    />
                                                </svg>

                                            </div>

                                            <input
                                                type="text"
                                                name="business_name"
                                                value={formData.business_name}
                                                onChange={handleChange}
                                                placeholder="Royal Events"
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                            />

                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-800">
                                            Phone Number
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
                                                        d="M3 5a2 2 0 012-2h3.28a2 2 0 011.94 1.515L11 8a2 2 0 01-.5 1.94l-1.27 1.27a16 16 0 006.56 6.56l1.27-1.27A2 2 0 0119 16l3.485 0.78A2 2 0 0124 18.72V22a2 2 0 01-2 2h-1C9.954 24 0 14.046 0 2V1a2 2 0 012-2h3"
                                                    />
                                                </svg>

                                            </div>

                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="9876543210"
                                                maxLength="10"
                                                inputMode="numeric"
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                            />

                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-800">
                                            Business Address
                                        </label>

                                        <div className="relative">

                                            <div className="pointer-events-none absolute left-4 top-4 text-gray-400">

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
                                                        d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                                                    />

                                                    <circle
                                                        cx="12"
                                                        cy="11"
                                                        r="3"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                    />
                                                </svg>

                                            </div>

                                            <textarea
                                                rows="4"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleChange}
                                                placeholder="Enter your complete business address"
                                                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-400/10"
                                            />

                                        </div>
                                    </div>

                                    {/* Information */}
                                    <div className="rounded-2xl border border-yellow-100 bg-yellow-50 p-4">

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
                                                        d="M13 16h-1v-4h-1m1-4h.01M12 21a9 9 0 110-18 9 9 0 010 18z"
                                                    />
                                                </svg>

                                            </div>

                                            <div>
                                                <p className="text-sm font-bold text-gray-900">
                                                    What happens next?
                                                </p>

                                                <p className="mt-1 text-xs leading-5 text-gray-600">
                                                    After creating your owner
                                                    profile, you can access your
                                                    owner dashboard and start
                                                    managing your venues.
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                    {/* Submit */}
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

                                                Creating Owner Profile...
                                            </>
                                        ) : (
                                            <>
                                                Become a Venue Owner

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

                                {/* Cancel */}
                                <div className="mt-6 text-center">

                                    <button
                                        type="button"
                                        onClick={() => navigate("/")}
                                        className="text-sm font-semibold text-gray-400 transition hover:text-gray-900"
                                    >
                                        Maybe later
                                    </button>

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default BecomeOwnerPage;