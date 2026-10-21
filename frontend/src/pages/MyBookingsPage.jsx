import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function MyBookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem("access");

                const response = await axios.get(
                    "http://127.0.0.1:8000/api/bookings/get-bookings/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setBookings(response.data);
            } catch (error) {
                console.log("Bookings fetch error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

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

    // =========================
    // STATUS DOT
    // =========================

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

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* =================================
                    HEADER
                ================================= */}

                <section className="border-b border-gray-200 bg-white">

                    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                            <div>

                                <div className="mb-2 flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />

                                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-500 sm:text-xs">
                                        Your Reservations
                                    </p>
                                </div>

                                <h1 className="text-2xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                                    My Bookings
                                </h1>

                                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                                    View and manage your venue reservations
                                    in one place.
                                </p>

                            </div>

                            {!loading && (
                                <div className="w-fit rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600 sm:text-sm">
                                    {bookings.length}{" "}
                                    {bookings.length === 1
                                        ? "booking"
                                        : "bookings"}
                                </div>
                            )}

                        </div>

                    </div>

                </section>

                {/* =================================
                    BOOKINGS
                ================================= */}

                <section className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-10 lg:px-8">

                    {/* =========================
                        LOADING
                    ========================== */}

                    {loading ? (
                        <div className="space-y-4 sm:space-y-5">

                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white sm:rounded-3xl"
                                >
                                    <div className="flex flex-col md:flex-row">

                                        <div className="h-48 w-full bg-gray-200 sm:h-56 md:h-auto md:w-64" />

                                        <div className="flex-1 p-4 sm:p-6">

                                            <div className="h-5 w-40 rounded bg-gray-200" />

                                            <div className="mt-3 h-4 w-28 rounded bg-gray-200" />

                                            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                                <div className="h-16 rounded-xl bg-gray-100" />
                                                <div className="h-16 rounded-xl bg-gray-100" />
                                                <div className="h-16 rounded-xl bg-gray-100" />
                                                <div className="h-16 rounded-xl bg-gray-100" />
                                            </div>

                                            <div className="mt-5 h-11 rounded-xl bg-gray-200" />

                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    ) : bookings.length > 0 ? (

                        <div className="space-y-4 sm:space-y-5">

                            {bookings.map((booking) => (

                                <article
                                    key={booking.id}
                                    className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:shadow-lg sm:rounded-3xl sm:hover:-translate-y-1 sm:hover:shadow-xl"
                                >

                                    <div className="flex flex-col md:flex-row">

                                        {/* =========================
                                            IMAGE
                                        ========================== */}

                                        <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-56 md:h-auto md:w-64 lg:w-72">

                                            <img
                                                src={`http://127.0.0.1:8000${booking.venue_image}`}
                                                alt={booking.venue_name}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                                            {/* Mobile Booking ID */}
                                            <div className="absolute bottom-3 left-3 md:hidden">
                                                <p className="rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                                                    Booking #{booking.id}
                                                </p>
                                            </div>

                                        </div>

                                        {/* =========================
                                            CONTENT
                                        ========================== */}

                                        <div className="min-w-0 flex-1 p-4 sm:p-6">

                                            {/* =========================
                                                TOP ROW
                                            ========================== */}

                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                                <div className="min-w-0">

                                                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-yellow-500 sm:text-xs">
                                                        Venue Reservation
                                                    </p>

                                                    <h2 className="mt-1.5 truncate text-lg font-bold text-gray-950 transition group-hover:text-yellow-500 sm:text-2xl">
                                                        {booking.venue_name}
                                                    </h2>

                                                    <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-gray-500 sm:text-sm">

                                                        <svg
                                                            className="h-4 w-4 shrink-0 text-gray-400"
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

                                                {/* Status */}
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

                                            {/* =========================
                                                BOOKING INFO
                                            ========================== */}

                                            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3 lg:grid-cols-4">

                                                {/* Date */}
                                                <div className="rounded-xl bg-gray-50 p-3 sm:rounded-2xl sm:p-4">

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

                                                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400 sm:text-[10px]">
                                                            Date
                                                        </p>

                                                    </div>

                                                    <p className="mt-2 truncate text-xs font-bold text-gray-900 sm:text-sm">
                                                        {booking.booking_date}
                                                    </p>

                                                </div>

                                                {/* Time */}
                                                <div className="rounded-xl bg-gray-50 p-3 sm:rounded-2xl sm:p-4">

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

                                                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400 sm:text-[10px]">
                                                            Time
                                                        </p>

                                                    </div>

                                                    <p className="mt-2 truncate text-xs font-bold text-gray-900 sm:text-sm">
                                                        {booking.time_slot_name ||
                                                            "Not specified"}
                                                    </p>

                                                </div>

                                                {/* Guests */}
                                                <div className="rounded-xl bg-gray-50 p-3 sm:rounded-2xl sm:p-4">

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

                                                        <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400 sm:text-[10px]">
                                                            Guests
                                                        </p>

                                                    </div>

                                                    <p className="mt-2 truncate text-xs font-bold text-gray-900 sm:text-sm">
                                                        {booking.guest_count}
                                                    </p>

                                                </div>

                                                {/* Amount */}
                                                <div className="rounded-xl bg-yellow-50 p-3 sm:rounded-2xl sm:p-4">

                                                    <div className="flex items-center gap-2">

                                                        <span className="text-sm font-bold text-yellow-600">
                                                            ₹
                                                        </span>

                                                        <p className="text-[9px] font-semibold uppercase tracking-wider text-yellow-600 sm:text-[10px]">
                                                            Total
                                                        </p>

                                                    </div>

                                                    <p className="mt-1 truncate text-base font-extrabold text-gray-950 sm:text-lg">
                                                        ₹
                                                        {Number(
                                                            booking.total_amount
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </p>

                                                </div>

                                            </div>

                                            {/* =========================
                                                BOTTOM
                                            ========================== */}

                                            <div className="mt-5 border-t border-gray-100 pt-4 sm:mt-6 sm:pt-5">

                                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                                    {/* Booking ID */}
                                                    <div className="hidden sm:block">

                                                        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                                                            Booking ID
                                                        </p>

                                                        <p className="mt-0.5 text-sm font-semibold text-gray-700">
                                                            #{booking.id}
                                                        </p>

                                                    </div>

                                                    {/* Button */}
                                                    <Link
                                                        to={`/my-bookings/${booking.id}`}
                                                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 px-5 py-3 text-xs font-bold text-white transition duration-300 hover:bg-yellow-400 hover:text-gray-950 sm:w-auto sm:px-6 sm:text-sm"
                                                    >
                                                        View Booking

                                                        <svg
                                                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
                                                    </Link>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </article>

                            ))}

                        </div>

                    ) : (

                        /* =========================
                            EMPTY STATE
                        ========================== */

                        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center sm:rounded-3xl sm:px-6 sm:py-20">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-3xl sm:h-20 sm:w-20 sm:rounded-3xl sm:text-4xl">
                                🏛️
                            </div>

                            <h2 className="mt-5 text-xl font-bold text-gray-950 sm:mt-6 sm:text-2xl">
                                No bookings yet
                            </h2>

                            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-gray-500 sm:text-sm">
                                You haven't made any venue reservations yet.
                                Discover a venue and make your first booking.
                            </p>

                            <Link
                                to="/venues"
                                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950 sm:mt-7 sm:w-auto"
                            >
                                Explore Venues
                                <span>→</span>
                            </Link>

                        </div>
                    )}

                </section>

            </main>
        </>
    );
}

export default MyBookingsPage;