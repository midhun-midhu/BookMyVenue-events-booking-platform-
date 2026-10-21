import Navbar from "../components/Navbar";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function VenueDetailsPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [venue, setVenue] = useState(null);

    const [bookingData, setBookingData] = useState({
        booking_date: "",
        guest_count: "",
        time_slot: "",
    });

    // ================================
    // Handle input
    // ================================
    const handleChange = (e) => {
        setBookingData({
            ...bookingData,
            [e.target.name]: e.target.value,
        });
    };

    // ================================
    // Book Now
    // ================================
    const handleBooking = async () => {
        const token = localStorage.getItem("access");

        // Login check
        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        // Validation
        if (
            !bookingData.booking_date ||
            !bookingData.guest_count ||
            !bookingData.time_slot
        ) {
            alert("Please fill all fields.");
            return;
        }

        // Capacity validation
        if (
            venue.capacity &&
            Number(bookingData.guest_count) > Number(venue.capacity)
        ) {
            alert(
                `Guest count cannot exceed the venue capacity of ${venue.capacity}.`
            );
            return;
        }

        try {
            // Check availability
            const response = await axios.post(
                "http://127.0.0.1:8000/api/bookings/check-availability/",
                {
                    venue: venue.id,
                    booking_date: bookingData.booking_date,
                    time_slot: bookingData.time_slot,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!response.data.available) {
                alert(
                    "This venue is already booked for the selected date and time."
                );
                return;
            }

            // Go to checkout
            navigate("/checkout", {
                state: {
                    venueId: venue.id,
                    venueName: venue.name,
                    bookingDate: bookingData.booking_date,
                    guestCount: bookingData.guest_count,
                    timeSlot: bookingData.time_slot,
                    amount: venue.price,
                },
            });
        } catch (error) {
            console.log(error);

            alert("Something went wrong while checking availability.");
        }
    };

    // ================================
    // Fetch venue
    // ================================
    useEffect(() => {
        const fetchVenue = async () => {
            try {
                const response = await axios.get(
                    `http://127.0.0.1:8000/api/venues/${id}/`
                );

                setVenue(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchVenue();
    }, [id]);

    // ================================
    // Loading
    // ================================
    if (!venue) {
        return (
            <>
                <Navbar />

                <main className="min-h-screen bg-slate-50">

                    <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">

                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-yellow-400"></div>

                        <p className="mt-5 text-sm font-medium text-gray-500">
                            Loading venue...
                        </p>

                    </div>

                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* ========================================= */}
                {/* PAGE */}
                {/* ========================================= */}

                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                    {/* Back */}
                    <Link
                        to="/venues"
                        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-950"
                    >
                        <span className="text-lg">←</span>
                        Back to Venues
                    </Link>


                    {/* ========================================= */}
                    {/* MAIN GRID */}
                    {/* ========================================= */}

                    <div className="grid gap-8 lg:grid-cols-[1.45fr_0.9fr]">

                        {/* ========================================= */}
                        {/* LEFT SIDE */}
                        {/* ========================================= */}

                        <div>

                            {/* Image Card */}
                            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                                <div className="relative">

                                    <img
                                        src={`http://127.0.0.1:8000${venue.image}`}
                                        alt={venue.name}
                                        className="h-[320px] w-full object-cover sm:h-[430px] lg:h-[520px]"
                                    />

                                    {/* Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>


                                    {/* Venue Type */}
                                    <div className="absolute left-5 top-5">

                                        <span className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                                            {venue.venue_type || "Venue"}
                                        </span>

                                    </div>


                                    {/* Bottom Image Info */}
                                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">

                                        <p className="text-sm font-medium text-white/80">
                                            📍 {venue.location}
                                        </p>

                                        <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                                            {venue.name}
                                        </h1>

                                    </div>

                                </div>

                            </div>


                            {/* ========================================= */}
                            {/* ABOUT VENUE */}
                            {/* ========================================= */}

                            <section className="mt-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                                <div className="mb-6">

                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                        About
                                    </p>

                                    <h2 className="mt-2 text-2xl font-bold text-gray-950">
                                        About this venue
                                    </h2>

                                </div>

                                <p className="text-sm leading-7 text-gray-600 sm:text-base">
                                    {venue.description}
                                </p>

                            </section>


                            {/* ========================================= */}
                            {/* VENUE INFO */}
                            {/* ========================================= */}

                            <section className="mt-6 grid gap-4 sm:grid-cols-2">

                                {/* Capacity */}
                                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50 text-xl">
                                            👥
                                        </div>

                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                Capacity
                                            </p>

                                            <p className="mt-1 text-lg font-bold text-gray-950">
                                                {venue.capacity} guests
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                {/* Location */}
                                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50 text-xl">
                                            📍
                                        </div>

                                        <div className="min-w-0">

                                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                Location
                                            </p>

                                            <p className="mt-1 truncate text-lg font-bold text-gray-950">
                                                {venue.location}
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </section>


                            {/* ========================================= */}
                            {/* AMENITIES */}
                            {/* ========================================= */}

                            <section className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                    Facilities
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-gray-950">
                                    Amenities
                                </h2>

                                <div className="mt-6 flex flex-wrap gap-3">

                                    {venue.amenities &&
                                    venue.amenities.length > 0 ? (
                                        venue.amenities.map((amenity) => (
                                            <span
                                                key={amenity.id}
                                                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-yellow-300 hover:bg-yellow-50"
                                            >
                                                {amenity.name}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="text-sm text-gray-500">
                                            No amenities available.
                                        </p>
                                    )}

                                </div>

                            </section>

                        </div>


                        {/* ========================================= */}
                        {/* RIGHT SIDE - BOOKING CARD */}
                        {/* ========================================= */}

                        <div>

                            <div className="lg:sticky lg:top-28">

                                <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/40 sm:p-7">

                                    {/* Price */}
                                    <div className="flex items-end justify-between border-b border-gray-100 pb-6">

                                        <div>

                                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                                Starting from
                                            </p>

                                            <div className="mt-1 flex items-baseline gap-1">

                                                <span className="text-3xl font-extrabold text-gray-950">
                                                    ₹
                                                    {Number(
                                                        venue.price
                                                    ).toLocaleString("en-IN")}
                                                </span>

                                                <span className="text-sm text-gray-400">
                                                    / day
                                                </span>

                                            </div>

                                        </div>


                                        {/* Status */}
                                        <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">

                                            <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>

                                            Available

                                        </span>

                                    </div>


                                    {/* Booking Title */}
                                    <div className="py-6">

                                        <h2 className="text-xl font-bold text-gray-950">
                                            Book this venue
                                        </h2>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Select your date, time and guest
                                            count.
                                        </p>

                                    </div>


                                    {/* Form */}
                                    <div className="space-y-5">

                                        {/* Date */}
                                        <div>

                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                Booking Date
                                            </label>

                                            <input
                                                type="date"
                                                name="booking_date"
                                                value={
                                                    bookingData.booking_date
                                                }
                                                onChange={handleChange}
                                                min={
                                                    new Date()
                                                        .toISOString()
                                                        .split("T")[0]
                                                }
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium text-gray-800 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                            />

                                        </div>


                                        {/* Time */}
                                        <div>

                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                Time Slot
                                            </label>

                                            <select
                                                name="time_slot"
                                                value={
                                                    bookingData.time_slot
                                                }
                                                onChange={handleChange}
                                                className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium text-gray-800 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                            >

                                                <option value="">
                                                    Select Time Slot
                                                </option>

                                                <option value="1">
                                                    Morning
                                                </option>

                                                <option value="2">
                                                    Afternoon
                                                </option>

                                                <option value="3">
                                                    Evening
                                                </option>

                                                <option value="4">
                                                    Night
                                                </option>

                                            </select>

                                        </div>


                                        {/* Guests */}
                                        <div>

                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                Number of Guests
                                            </label>

                                            <input
                                                type="number"
                                                name="guest_count"
                                                min="1"
                                                max={venue.capacity}
                                                placeholder={`Up to ${venue.capacity} guests`}
                                                value={
                                                    bookingData.guest_count
                                                }
                                                onChange={handleChange}
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium text-gray-800 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                            />

                                        </div>

                                    </div>


                                    {/* Summary */}
                                    <div className="mt-6 rounded-2xl bg-yellow-50 p-4">

                                        <div className="flex items-center justify-between">

                                            <span className="text-sm font-medium text-gray-600">
                                                Venue price
                                            </span>

                                            <span className="text-sm font-bold text-gray-900">
                                                ₹
                                                {Number(
                                                    venue.price
                                                ).toLocaleString("en-IN")}
                                            </span>

                                        </div>

                                        <div className="mt-2 flex items-center justify-between">

                                            <span className="text-xs text-gray-500">
                                                Payment handled securely at
                                                checkout
                                            </span>

                                        </div>

                                    </div>


                                    {/* Book Button */}
                                    <button
                                        onClick={handleBooking}
                                        className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-gray-950 px-6 py-4 text-sm font-bold text-white shadow-lg transition duration-300 hover:bg-yellow-400 hover:text-gray-950"
                                    >
                                        Book Now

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

                                    </button>


                                    <p className="mt-4 text-center text-xs text-gray-400">
                                        You will be able to review your booking
                                        before payment.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </main>
        </>
    );
}

export default VenueDetailsPage;