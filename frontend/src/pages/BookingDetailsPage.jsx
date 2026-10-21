import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function BookingDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(false);
    const [error, setError] = useState("");

    // =========================
    // FETCH BOOKING
    // =========================

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(
                    `bookings/booking-details/${id}/`
                );

                console.log("BOOKING:", response.data);

                setBooking(response.data);
            } catch (error) {
                console.error("BOOKING DETAILS ERROR:", error);

                setError(
                    error.response?.data?.detail ||
                    error.response?.data?.message ||
                    "Unable to load booking details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBooking();
    }, [id]);

    // =========================
    // STATUS STYLE
    // =========================

    const getStatusStyle = (status) => {
        switch (status?.toUpperCase()) {
            case "ACCEPTED":
                return "border-green-200 bg-green-50 text-green-700";

            case "PENDING":
                return "border-yellow-200 bg-yellow-50 text-yellow-700";

            case "REJECTED":
                return "border-red-200 bg-red-50 text-red-700";

            case "CANCELLED":
                return "border-gray-200 bg-gray-100 text-gray-600";

            default:
                return "border-blue-200 bg-blue-50 text-blue-700";
        }
    };

    const getStatusDot = (status) => {
        switch (status?.toUpperCase()) {
            case "ACCEPTED":
                return "bg-green-500";

            case "PENDING":
                return "bg-yellow-500";

            case "REJECTED":
                return "bg-red-500";

            case "CANCELLED":
                return "bg-gray-400";

            default:
                return "bg-blue-500";
        }
    };

    // =========================
    // CANCEL BOOKING
    // =========================

    const handleCancelBooking = async () => {
        if (!booking) return;

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) return;

        try {
            setCancelling(true);
            setError("");

            const response = await api.patch(
                `bookings/cancel-booking/${booking.id}/`,
                {}
            );

            console.log("CANCEL RESPONSE:", response.data);

            // Update booking immediately
            setBooking((prev) => ({
                ...prev,
                ...(response.data?.booking || {}),
                status:
                    response.data?.booking?.status ||
                    response.data?.status ||
                    "CANCELLED",
            }));

            alert("Booking cancelled successfully.");
        } catch (error) {
            console.error("CANCEL BOOKING ERROR:", error);

            setError(
                error.response?.data?.message ||
                error.response?.data?.detail ||
                "Failed to cancel the booking."
            );
        } finally {
            setCancelling(false);
        }
    };

    // =========================
    // LOADING
    // =========================

    if (loading) {
        return (
            <>
                <Navbar />

                <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
                    <div className="mx-auto max-w-5xl">

                        <div className="mb-6 h-5 w-32 animate-pulse rounded bg-gray-200" />

                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:rounded-3xl">

                            <div className="h-52 animate-pulse bg-gray-200 sm:h-72" />

                            <div className="space-y-5 p-5 sm:p-8">
                                <div className="h-8 w-64 animate-pulse rounded bg-gray-200" />
                                <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                    {[1, 2, 3, 4].map((item) => (
                                        <div
                                            key={item}
                                            className="h-20 animate-pulse rounded-2xl bg-gray-100"
                                        />
                                    ))}
                                </div>

                                <div className="h-12 animate-pulse rounded-xl bg-gray-200" />
                            </div>

                        </div>
                    </div>
                </main>

                <Footer />
            </>
        );
    }

    // =========================
    // ERROR
    // =========================

    if (!booking) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4">
                    <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                            <svg
                                className="h-8 w-8"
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
                        </div>

                        <h1 className="mt-5 text-2xl font-bold text-gray-950">
                            Unable to load booking
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            {error || "The booking could not be found."}
                        </p>

                        <Link
                            to="/my-bookings"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-yellow-400 hover:text-gray-950"
                        >
                            Back to My Bookings
                        </Link>
                    </div>
                </main>

                <Footer />
            </>
        );
    }

    const isCancelled =
        booking.status?.toUpperCase() === "CANCELLED";

    const isRejected =
        booking.status?.toUpperCase() === "REJECTED";

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* =========================
                    PAGE HEADER
                ========================== */}

                <section className="border-b border-gray-200 bg-white">

                    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">

                        <button
                            type="button"
                            onClick={() => navigate("/my-bookings")}
                            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 transition hover:text-gray-950 sm:text-sm"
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

                            Back to My Bookings
                        </button>

                    </div>

                </section>

                {/* =========================
                    CONTENT
                ========================== */}

                <section className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-10">

                    {/* Global error */}
                    {error && (
                        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            <svg
                                className="mt-0.5 h-5 w-5 shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 01-18 0z"
                                />
                            </svg>

                            <span>{error}</span>
                        </div>
                    )}

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:rounded-3xl">

                        {/* =========================
                            VENUE IMAGE
                        ========================== */}

                        <div className="relative h-52 w-full overflow-hidden sm:h-72 md:h-80">

                            <img
                                src={`http://127.0.0.1:8000${booking.venue_image}`}
                                alt={booking.venue_name}
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                            {/* Image bottom details */}
                            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">

                                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                                    <div className="min-w-0">

                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-yellow-400 sm:text-xs">
                                            Venue Reservation
                                        </p>

                                        <h1 className="mt-1 truncate text-2xl font-black text-white sm:text-3xl md:text-4xl">
                                            {booking.venue_name}
                                        </h1>

                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-200 sm:text-sm">

                                            <svg
                                                className="h-4 w-4 shrink-0"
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

                                            <span className="truncate">
                                                {booking.venue_location}
                                            </span>

                                        </p>

                                    </div>

                                    <span
                                        className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold sm:text-xs ${getStatusStyle(
                                            booking.status
                                        )}`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${getStatusDot(
                                                booking.status
                                            )}`}
                                        />

                                        {booking.status}
                                    </span>

                                </div>

                            </div>
                        </div>

                        {/* =========================
                            DETAILS
                        ========================== */}

                        <div className="p-4 sm:p-6 lg:p-8">

                            {/* Booking ID */}
                            <div className="mb-5 flex items-center justify-between gap-3 border-b border-gray-100 pb-5">

                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                        Booking ID
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-gray-800 sm:text-base">
                                        #{booking.id}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                        Reservation
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-gray-500 sm:text-sm">
                                        BookMyVenue
                                    </p>
                                </div>

                            </div>

                            {/* Information grid */}
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                                {/* Date */}
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <div className="flex items-center gap-2">
                                        <svg
                                            className="h-4 w-4 text-gray-400"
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

                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                            Date
                                        </p>
                                    </div>

                                    <p className="mt-2 text-sm font-bold text-gray-900">
                                        {booking.booking_date}
                                    </p>
                                </div>

                                {/* Time */}
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <div className="flex items-center gap-2">
                                        <svg
                                            className="h-4 w-4 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>

                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                            Time
                                        </p>
                                    </div>

                                    <p className="mt-2 truncate text-sm font-bold text-gray-900">
                                        {booking.time_slot_name ||
                                            "Not specified"}
                                    </p>
                                </div>

                                {/* Guests */}
                                <div className="rounded-2xl bg-gray-50 p-4">
                                    <div className="flex items-center gap-2">
                                        <svg
                                            className="h-4 w-4 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M17 20h5v-1a7 7 0 00-14 0v1h5m4-11a4 4 0 11-8 0 4 4 0 018 0z"
                                            />
                                        </svg>

                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                            Guests
                                        </p>
                                    </div>

                                    <p className="mt-2 text-sm font-bold text-gray-900">
                                        {booking.guest_count}
                                    </p>
                                </div>

                                {/* Amount */}
                                <div className="rounded-2xl bg-yellow-50 p-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-yellow-600">
                                            ₹
                                        </span>

                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-yellow-600">
                                            Total
                                        </p>
                                    </div>

                                    <p className="mt-1 text-lg font-black text-gray-950">
                                        ₹
                                        {Number(
                                            booking.total_amount
                                        ).toLocaleString("en-IN")}
                                    </p>
                                </div>

                            </div>

                            {/* =========================
                                PAYMENT
                            ========================== */}

                            <div className="mt-6 rounded-2xl border border-gray-200 p-4 sm:p-5">

                                <div className="flex items-center justify-between gap-4">

                                    <div className="flex items-center gap-3">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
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
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-gray-900">
                                                Payment
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                Your booking payment
                                            </p>
                                        </div>

                                    </div>

                                    <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                                        Paid
                                    </span>

                                </div>

                            </div>

                            {/* =========================
                                ACTIONS
                            ========================== */}

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">

                                <Link
                                    to="/my-bookings"
                                    className="inline-flex w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50 sm:w-auto"
                                >
                                    Back to Bookings
                                </Link>

                                {!isCancelled && !isRejected && (
                                    <button
                                        type="button"
                                        onClick={handleCancelBooking}
                                        disabled={cancelling}
                                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                    >
                                        {cancelling ? (
                                            <>
                                                <svg
                                                    className="h-4 w-4 animate-spin"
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

                                                Cancelling...
                                            </>
                                        ) : (
                                            <>
                                                Cancel Booking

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
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                )}

                            </div>

                            {/* Cancelled notice */}
                            {isCancelled && (
                                <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-center text-xs font-semibold text-gray-500 sm:text-sm">
                                    This booking has been cancelled.
                                </div>
                            )}

                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default BookingDetailsPage;