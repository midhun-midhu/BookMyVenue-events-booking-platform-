import Navbar from "../components/Navbar";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

function CheckoutPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state;

    const [processing, setProcessing] = useState(false);

    // ================================
    // Time Slot Name
    // ================================
    const getTimeSlotName = (slot) => {
        const slots = {
            "1": "Morning",
            "2": "Afternoon",
            "3": "Evening",
            "4": "Night",
        };

        return slots[String(slot)] || slot;
    };

    // ================================
    // Format Date
    // ================================
    const formatDate = (date) => {
        if (!date) return "-";

        const formattedDate = new Date(`${date}T00:00:00`);

        return formattedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // ================================
    // No Booking Data
    // ================================
    if (!booking) {
        return (
            <>
                <Navbar />

                <main className="min-h-screen bg-slate-50">

                    <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">

                        <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-50 text-4xl">
                                !
                            </div>

                            <h1 className="mt-6 text-2xl font-bold text-gray-950">
                                No Booking Data Found
                            </h1>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Your checkout information is missing.
                                Please select a venue and start your booking
                                again.
                            </p>

                            <Link
                                to="/venues"
                                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"
                            >
                                Browse Venues
                                <span>→</span>
                            </Link>

                        </div>

                    </div>

                </main>
            </>
        );
    }

    // ================================
    // Payment
    // ================================
    const handlePayment = async () => {
        if (processing) return;

        setProcessing(true);

        console.log("Booking data:", booking);

        try {

            // ==========================================
            // 1. Create booking in database
            // ==========================================

            const bookingResponse = await api.post(
                "bookings/create/",
                {
                    venue: booking.venueId,
                    booking_date: booking.bookingDate,
                    guest_count: booking.guestCount,
                    time_slot: booking.timeSlot,
                    total_amount: booking.amount,
                }
            );

            const savedBooking = bookingResponse.data;

            console.log(
                "Booking created:",
                savedBooking
            );


            // ==========================================
            // 2. Create Stripe PaymentIntent
            // ==========================================

            const paymentResponse = await api.post(
                "bookings/create-payment-intent/",
                {
                    booking_id: savedBooking.id,
                }
            );

            console.log(
                "Payment Intent:",
                paymentResponse.data
            );


            // ==========================================
            // 3. Go to Payment page
            // ==========================================

            navigate("/payment", {
                state: {
                    ...booking,

                    // Database booking ID
                    id: savedBooking.id,

                    // Stripe information
                    clientSecret:
                        paymentResponse.data.client_secret,

                    paymentIntentId:
                        paymentResponse.data.payment_intent_id,
                },
            });

        } catch (error) {

            console.error(
                "Checkout error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.error ||
                "Unable to start payment"
            );

            setProcessing(false);
        }
    };


    const formattedAmount = Number(
        booking.amount
    ).toLocaleString("en-IN");


    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* ========================================= */}
                {/* PAGE HEADER */}
                {/* ========================================= */}

                <section className="border-b border-gray-200 bg-white">

                    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                        <Link
                            to={`/venues/${booking.venueId}`}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-950"
                        >
                            <span className="text-lg">
                                ←
                            </span>

                            Back to Venue
                        </Link>

                        <div className="mt-6">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                Secure Checkout
                            </p>

                            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                                Confirm Your Booking
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
                                Review your booking details before continuing
                                to secure payment.
                            </p>

                        </div>

                    </div>

                </section>


                {/* ========================================= */}
                {/* CHECKOUT CONTENT */}
                {/* ========================================= */}

                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">


                        {/* ========================================= */}
                        {/* LEFT - BOOKING SUMMARY */}
                        {/* ========================================= */}

                        <div className="space-y-6">

                            {/* Venue Card */}
                            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                                <div className="p-6 sm:p-8">

                                    <div className="flex items-start gap-4">

                                        {/* Venue Icon */}
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-yellow-50 text-2xl">
                                            🏛
                                        </div>

                                        <div className="min-w-0">

                                            <p className="text-xs font-semibold uppercase tracking-wider text-yellow-500">
                                                Selected Venue
                                            </p>

                                            <h2 className="mt-1 text-xl font-bold text-gray-950 sm:text-2xl">
                                                {booking.venueName}
                                            </h2>

                                        </div>

                                    </div>


                                    {/* Booking Details */}
                                    <div className="mt-8 grid gap-4 sm:grid-cols-2">


                                        {/* Date */}
                                        <div className="rounded-2xl bg-gray-50 p-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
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

                                                <div>

                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Booking Date
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {formatDate(
                                                            booking.bookingDate
                                                        )}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>


                                        {/* Time */}
                                        <div className="rounded-2xl bg-gray-50 p-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                                                    ◷
                                                </div>

                                                <div>

                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Time Slot
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {getTimeSlotName(
                                                            booking.timeSlot
                                                        )}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>


                                        {/* Guests */}
                                        <div className="rounded-2xl bg-gray-50 p-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                                                    👥
                                                </div>

                                                <div>

                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Guests
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {booking.guestCount}
                                                        {" "}
                                                        guests
                                                    </p>

                                                </div>

                                            </div>

                                        </div>


                                        {/* Booking ID */}
                                        <div className="rounded-2xl bg-gray-50 p-5">

                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                                                    #
                                                </div>

                                                <div>

                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Reservation
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        Ready to confirm
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* Secure Payment Information */}
                            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                                <div className="flex items-start gap-4">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50">

                                        <svg
                                            className="h-6 w-6 text-green-600"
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

                                        <h3 className="font-bold text-gray-950">
                                            Secure Payment
                                        </h3>

                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Your payment will be securely
                                            processed through Stripe. Your
                                            card details are handled by the
                                            payment provider.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ========================================= */}
                        {/* RIGHT - PRICE SUMMARY */}
                        {/* ========================================= */}

                        <div>

                            <div className="lg:sticky lg:top-28">

                                <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/30 sm:p-7">

                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                        Booking Summary
                                    </p>




                                    {/* Venue */}
                                    <div className="mt-7 rounded-2xl bg-gray-50 p-4">

                                        <p className="text-xs font-medium text-gray-400">
                                            Venue
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-gray-900">
                                            {booking.venueName}
                                        </p>

                                    </div>


                                    {/* Pricing */}
                                    <div className="mt-6 space-y-4">

                                        <div className="flex items-center justify-between">

                                            <span className="text-sm text-gray-500">
                                                Venue price
                                            </span>

                                            <span className="text-sm font-semibold text-gray-900">
                                                ₹{formattedAmount}
                                            </span>

                                        </div>


                                        <div className="flex items-center justify-between">

                                            <span className="text-sm text-gray-500">
                                                Guests
                                            </span>

                                            <span className="text-sm font-semibold text-gray-900">
                                                {booking.guestCount}
                                            </span>

                                        </div>


                                        <div className="flex items-center justify-between">

                                            <span className="text-sm text-gray-500">
                                                Time slot
                                            </span>

                                            <span className="text-sm font-semibold text-gray-900">
                                                {getTimeSlotName(
                                                    booking.timeSlot
                                                )}
                                            </span>

                                        </div>

                                    </div>


                                    {/* Divider */}
                                    <div className="my-6 border-t border-gray-200"></div>


                                    {/* Total */}
                                    <div className="rounded-2xl bg-yellow-50 p-5">

                                        <div className="flex items-end justify-between">

                                            <div>

                                                <p className="text-xs font-semibold uppercase tracking-wide text-yellow-600">
                                                    Total Amount
                                                </p>

                                                <p className="mt-1 text-3xl font-extrabold text-gray-950">
                                                    ₹{formattedAmount}
                                                </p>

                                            </div>

                                            <span className="text-xs text-gray-400">
                                                INR
                                            </span>

                                        </div>

                                    </div>


                                    {/* Confirm Button */}
                                    <button
                                        onClick={handlePayment}
                                        disabled={processing}
                                        className={`mt-6 flex w-full items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-bold transition duration-300 ${
                                            processing
                                                ? "cursor-not-allowed bg-gray-400 text-white"
                                                : "bg-gray-950 text-white hover:bg-yellow-400 hover:text-gray-950"
                                        }`}
                                    >

                                        {processing ? (
                                            <>
                                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>

                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                Confirm & Pay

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
                                                        d="M9 5l7 7-7 7"
                                                    />
                                                </svg>
                                            </>
                                        )}

                                    </button>


                                    {/* Payment note */}
                                    <div className="mt-5 flex items-start gap-3 rounded-xl bg-gray-50 p-4">

                                        <span className="text-sm">
                                            🔒
                                        </span>

                                        <p className="text-xs leading-5 text-gray-500">
                                            By continuing, you'll proceed to
                                            the secure payment page to
                                            complete your reservation.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>
        </>
    );
}

export default CheckoutPage;