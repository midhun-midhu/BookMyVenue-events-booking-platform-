import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function BookingSuccessPage() {

    const navigate = useNavigate();

    const [countdown, setCountdown] = useState(30);

    useEffect(() => {

        const timer = setInterval(() => {

            setCountdown((prev) => {

                if (prev <= 1) {

                    clearInterval(timer);

                    navigate("/my-bookings");

                    return 0;
                }

                return prev - 1;
            });

        }, 1000);

        return () => clearInterval(timer);

    }, [navigate]);


    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">

                <div className="mx-auto flex max-w-2xl justify-center">

                    <div className="w-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-200/40">

                        {/* ========================= */}
                        {/* SUCCESS HEADER */}
                        {/* ========================= */}

                        <div className="relative overflow-hidden bg-gray-950 px-6 py-12 text-center sm:px-10">

                            {/* Decorative circles */}

                            <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-yellow-400/10 blur-2xl"></div>

                            <div className="absolute -bottom-20 -right-16 h-48 w-48 rounded-full bg-yellow-400/10 blur-2xl"></div>


                            <div className="relative">

                                {/* Success icon */}

                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-500/10 ring-8 ring-green-500/5">

                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-lg">

                                        <svg
                                            className="h-8 w-8"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2.5"
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>

                                    </div>

                                </div>


                                {/* Small title */}

                                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-yellow-400">
                                    Booking Confirmed
                                </p>


                                {/* Main title */}

                                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                    Payment Successful
                                </h1>


                                <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-300 sm:text-base">
                                    Your payment has been completed successfully
                                    and your venue booking has been created.
                                </p>

                            </div>

                        </div>


                        {/* ========================= */}
                        {/* CONTENT */}
                        {/* ========================= */}

                        <div className="p-6 sm:p-10">

                            {/* Confirmation box */}

                            <div className="rounded-2xl border border-green-100 bg-green-50 p-5">

                                <div className="flex items-start gap-4">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white">

                                        <svg
                                            className="h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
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

                                        <h2 className="text-sm font-bold text-green-900">
                                            Your booking is confirmed
                                        </h2>

                                        <p className="mt-1 text-sm leading-6 text-green-700">
                                            You can view your booking details,
                                            status and reservation information
                                            from My Bookings.
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* ========================= */}
                            {/* STATUS CARDS */}
                            {/* ========================= */}

                            <div className="mt-6 grid gap-3 sm:grid-cols-3">

                                {/* Booking */}

                                <div className="rounded-2xl bg-gray-50 p-4 text-center">

                                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                                        <svg
                                            className="h-5 w-5 text-gray-700"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <rect
                                                x="4"
                                                y="5"
                                                width="16"
                                                height="15"
                                                rx="2"
                                                strokeWidth="1.8"
                                            />

                                            <path
                                                d="M8 3v4M16 3v4M4 10h16"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    </div>

                                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                        Booking
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-gray-800">
                                        Confirmed
                                    </p>

                                </div>


                                {/* Payment */}

                                <div className="rounded-2xl bg-gray-50 p-4 text-center">

                                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">

                                        <svg
                                            className="h-5 w-5 text-gray-700"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <rect
                                                x="3"
                                                y="6"
                                                width="18"
                                                height="12"
                                                rx="2"
                                                strokeWidth="1.8"
                                            />

                                            <path
                                                d="M3 10h18"
                                                strokeWidth="1.8"
                                            />
                                        </svg>

                                    </div>

                                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                        Payment
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-green-600">
                                        Successful
                                    </p>

                                </div>


                                {/* Security */}

                                <div className="rounded-2xl bg-gray-50 p-4 text-center">

                                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">

                                        <svg
                                            className="h-5 w-5 text-gray-700"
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
                                            />
                                        </svg>

                                    </div>

                                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                        Security
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-gray-800">
                                        Secured
                                    </p>

                                </div>

                            </div>


                            {/* ========================= */}
                            {/* ACTION BUTTONS */}
                            {/* ========================= */}

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                                <button
                                    onClick={() =>
                                        navigate("/my-bookings")
                                    }
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-950 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-yellow-400 hover:text-gray-950"
                                >
                                    My Bookings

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

                                </button>


                                <Link
                                    to="/venues"
                                    className="flex flex-1 items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800 transition hover:border-yellow-300 hover:bg-yellow-50"
                                >
                                    Explore More Venues
                                </Link>

                            </div>


                            {/* ========================= */}
                            {/* COUNTDOWN */}
                            {/* ========================= */}

                            <div className="mt-7 text-center">

                                <p className="text-xs text-gray-400">
                                    Redirecting to My Bookings in
                                </p>

                                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2">

                                    <span className="font-bold text-gray-950">
                                        {countdown}
                                    </span>

                                    <span className="text-xs text-gray-500">
                                        seconds
                                    </span>

                                </div>

                            </div>


                            {/* ========================= */}
                            {/* FOOTER */}
                            {/* ========================= */}

                            <div className="mt-7 border-t border-gray-100 pt-6 text-center">

                                <p className="text-xs leading-5 text-gray-400">
                                    Thank you for choosing{" "}
                                    <span className="font-semibold text-gray-700">
                                        BookMyVenue
                                    </span>
                                    . We hope you have a wonderful experience.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </main>
        </>
    );
}

export default BookingSuccessPage;