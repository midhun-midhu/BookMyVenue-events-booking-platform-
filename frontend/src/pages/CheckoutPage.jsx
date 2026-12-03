import Navbar from "../components/Navbar";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

// Use the same clean SVG outline style and matching icon shapes as HomePage.
function CheckoutIcon({ name, className = "h-5 w-5" }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
    };

    const paths = {
        // Icons shared with HomePage use the exact same shapes.
        arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
        arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
        pin: (
            <>
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
        search: (
            <>
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
            </>
        ),
        users: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
        building: (
            <>
                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
            </>
        ),
        check: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 2.5 2.5L16 9" />
            </>
        ),
        shield: (
            <>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
        // Checkout-specific symbols use the same outline treatment.
        alert: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
            </>
        ),
        chevronLeft: <path d="m15 18-6-6 6-6" />,
        calendar: (
            <>
                <rect x="3.5" y="5" width="17" height="16" rx="2" />
                <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
            </>
        ),
        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),
        reservation: (
            <>
                <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5a1.5 1.5 0 0 1 1-1.5Z" />
                <path d="M14 3.5V8h4M9 13h6M9 17h6" />
            </>
        ),
        lock: (
            <>
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
            </>
        ),
        card: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 10h18M7 15h3" />
            </>
        ),
    };

    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            {...common}
            aria-hidden="true"
        >
            {paths[name] || paths.building}
        </svg>
    );
}

function CheckoutPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const booking = location.state;
    const [processing, setProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const getTimeSlotName = (slot) => {
        const slots = {
            "1": "Morning",
            "2": "Afternoon",
            "3": "Evening",
            "4": "Night",
        };
        return slots[String(slot)] || slot || "Not specified";
    };

    const formatDate = (date) => {
        if (!date) return "-";
        const formattedDate = new Date(`${date}T00:00:00`);
        if (Number.isNaN(formattedDate.getTime())) return date;

        return formattedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const handlePayment = async () => {
        if (processing) return;

        setProcessing(true);
        setErrorMessage("");

        try {
            // 1. Create booking in the database.
            const bookingResponse = await api.post("bookings/create/", {
                venue: booking.venueId,
                booking_date: booking.bookingDate,
                guest_count: Number(booking.guestCount),
                time_slot: Number(booking.timeSlot),
                total_amount: booking.amount,
            });

            const savedBooking = bookingResponse.data;

            // 2. Create a Stripe PaymentIntent for the saved booking.
            const paymentResponse = await api.post(
                "bookings/create-payment-intent/",
                { booking_id: savedBooking.id }
            );

            // 3. Continue to the payment page.
            navigate("/payment", {
                state: {
                    ...booking,
                    id: savedBooking.id,
                    clientSecret: paymentResponse.data.client_secret,
                    paymentIntentId: paymentResponse.data.payment_intent_id,
                },
            });
        } catch (error) {
            console.error(
                "Checkout error:",
                error.response?.data || error
            );

            const data = error.response?.data;
            const message =
                data?.error ||
                data?.detail ||
                data?.message ||
                (data && Object.values(data).flat().find((item) => typeof item === "string")) ||
                "Unable to start payment. Please try again.";

            setErrorMessage(message);
        } finally {
            setProcessing(false);
        }
    };

    if (!booking) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-slate-50">
                    <div className="mx-auto max-w-xl px-4 py-20 sm:px-6">
                        <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-yellow-600 sm:h-20 sm:w-20 sm:rounded-3xl">
                                <CheckoutIcon name="alert" className="h-8 w-8" />
                            </div>
                            <h1 className="mt-6 text-2xl font-bold text-gray-950">
                                No Booking Data Found
                            </h1>
                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Your checkout information is missing. Please select a venue and start your booking again.
                            </p>
                            <Link
                                to="/venues"
                                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"
                            >
                                Browse Venues
                                <CheckoutIcon name="arrowRight" className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    const formattedAmount = Number(booking.amount || 0).toLocaleString("en-IN");

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-slate-50">
                {/* Page header */}
                <section className="border-b border-gray-200 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
                        <Link
                            to={`/venues/${booking.venueId}`}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-950"
                        >
                            <CheckoutIcon name="chevronLeft" className="h-4 w-4" />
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
                                Review your booking details before continuing to secure payment.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Checkout content */}
                <section className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
                    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
                        {/* Booking details */}
                        <div className="space-y-6">
                            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm sm:rounded-3xl">
                                <div className="p-5 sm:p-8">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600 sm:h-14 sm:w-14 sm:rounded-2xl">
                                            <CheckoutIcon name="building" className="h-6 w-6" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-yellow-500">
                                                Selected Venue
                                            </p>
                                            <h2 className="mt-1 break-words text-xl font-bold text-gray-950 sm:text-2xl">
                                                {booking.venueName}
                                            </h2>
                                        </div>
                                    </div>

                                    <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
                                        <div className="rounded-2xl bg-gray-50 p-4 sm:p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-yellow-600 shadow-sm">
                                                    <CheckoutIcon name="calendar" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Booking Date
                                                    </p>
                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {formatDate(booking.bookingDate)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-2xl bg-gray-50 p-4 sm:p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-yellow-600 shadow-sm">
                                                    <CheckoutIcon name="clock" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Time Slot
                                                    </p>
                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {getTimeSlotName(booking.timeSlot)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-2xl bg-gray-50 p-4 sm:p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-yellow-600 shadow-sm">
                                                    <CheckoutIcon name="users" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Guests
                                                    </p>
                                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                                        {booking.guestCount} guests
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-2xl bg-gray-50 p-4 sm:p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-yellow-600 shadow-sm">
                                                    <CheckoutIcon name="reservation" />
                                                </div>
                                                <div className="min-w-0">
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
                            </section>

                            {/* Secure payment information */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                                        <CheckoutIcon name="shield" className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-950">Secure Payment</h3>
                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Your payment will be securely processed through Stripe. Your card details are handled by the payment provider.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Price summary */}
                        <aside>
                            <div className="lg:sticky lg:top-28">
                                <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/30 sm:rounded-3xl sm:p-7">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                        Booking Summary
                                    </p>

                                    <div className="mt-6 rounded-2xl bg-gray-50 p-4 sm:mt-7">
                                        <p className="text-xs font-medium text-gray-400">Venue</p>
                                        <p className="mt-1 break-words text-sm font-bold text-gray-900">
                                            {booking.venueName}
                                        </p>
                                    </div>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-sm text-gray-500">Venue price</span>
                                            <span className="text-sm font-semibold text-gray-900">₹{formattedAmount}</span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-sm text-gray-500">Guests</span>
                                            <span className="text-sm font-semibold text-gray-900">{booking.guestCount}</span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-sm text-gray-500">Time slot</span>
                                            <span className="text-right text-sm font-semibold text-gray-900">
                                                {getTimeSlotName(booking.timeSlot)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="my-6 border-t border-gray-200" />

                                    <div className="rounded-2xl bg-yellow-50 p-5">
                                        <div className="flex items-end justify-between gap-3">
                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-yellow-600">
                                                    Total Amount
                                                </p>
                                                <p className="mt-1 text-3xl font-extrabold text-gray-950">
                                                    ₹{formattedAmount}
                                                </p>
                                            </div>
                                            <span className="text-xs text-gray-400">INR</span>
                                        </div>
                                    </div>

                                    {errorMessage && (
                                        <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                            {errorMessage}
                                        </div>
                                    )}

                                    <button
                                        type="button"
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
                                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                Confirm &amp; Pay
                                                <CheckoutIcon name="arrowRight" className="h-5 w-5" />
                                            </>
                                        )}
                                    </button>

                                    <div className="mt-5 flex items-start gap-3 rounded-xl bg-gray-50 p-4">
                                        <span className="mt-0.5 text-gray-500">
                                            <CheckoutIcon name="lock" className="h-4 w-4" />
                                        </span>
                                        <p className="text-xs leading-5 text-gray-500">
                                            By continuing, you'll proceed to the secure payment page to complete your reservation.
                                        </p>
                                    </div>
                                </section>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}

export default CheckoutPage;