import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

const API_ORIGIN = "http://127.0.0.1:8000";

function Icon({ name, className = "h-5 w-5" }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
    };

    const paths = {
        arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
        back: <path d="m15 18-6-6 6-6" />,
        calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
        clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
        users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
        pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
        shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
        check: <path d="m5 12 4 4L19 6" />,
        refresh: <><path d="M20 7v5h-5" /><path d="M4 17v-5h5" /><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2" /></>,
        share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4m-6.6 8.4 6.6 3.6" /></>,
        sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" /></>,
        image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
        info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    };

    return (
        <svg viewBox="0 0 24 24" className={className} {...common} aria-hidden="true">
            {paths[name] || paths.info}
        </svg>
    );
}

function VenueDetailsPage() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [venue, setVenue] = useState(null);
    const [venueLoading, setVenueLoading] = useState(true);
    const [venueError, setVenueError] = useState("");

    const [timeSlots, setTimeSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(true);
    const [slotsError, setSlotsError] = useState("");
    const [slotAvailability, setSlotAvailability] = useState({});
    const [checkingAvailability, setCheckingAvailability] = useState(false);
    const [availabilityError, setAvailabilityError] = useState("");
    const [availabilityRefresh, setAvailabilityRefresh] = useState(0);

    const [bookingData, setBookingData] = useState({
        booking_date: "",
        guest_count: "",
        time_slot: "",
    });
    const [bookingError, setBookingError] = useState("");
    const [bookingLoading, setBookingLoading] = useState(false);
    const [shareMessage, setShareMessage] = useState("");

    const minBookingDate = useMemo(() => {
        const now = new Date();
        return [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0"),
        ].join("-");
    }, []);

    const imageUrl = venue?.image
        ? venue.image.startsWith("http")
            ? venue.image
            : `${API_ORIGIN}${venue.image}`
        : "";

    const formatMoney = (amount) =>
        Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2,
        });

    const formatTime = (value) => {
        if (!value) return "Time not specified";
        const [hours = "0", minutes = "00"] = value.split(":");
        const date = new Date();
        date.setHours(Number(hours), Number(minutes), 0, 0);
        return date.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
        });
    };

    // Load venue details.
    useEffect(() => {
        let active = true;

        const fetchVenue = async () => {
            try {
                setVenueLoading(true);
                setVenueError("");
                const response = await api.get(`venues/${id}/`);
                if (active) setVenue(response.data);
            } catch (error) {
                console.error("Venue fetch error:", error);
                if (active) {
                    setVenueError(
                        error.response?.data?.detail ||
                        "We couldn't load this venue. Please try again."
                    );
                }
            } finally {
                if (active) setVenueLoading(false);
            }
        };

        fetchVenue();
        return () => {
            active = false;
        };
    }, [id]);

    // Load configured time slots from Django.
    useEffect(() => {
        let active = true;

        const fetchTimeSlots = async () => {
            try {
                setSlotsLoading(true);
                setSlotsError("");
                const response = await api.get("bookings/time-slots/");
                if (active) {
                    setTimeSlots(Array.isArray(response.data) ? response.data : []);
                }
            } catch (error) {
                console.error("Time slot fetch error:", error);
                if (active) setSlotsError("Time slots could not be loaded.");
            } finally {
                if (active) setSlotsLoading(false);
            }
        };

        fetchTimeSlots();
        return () => {
            active = false;
        };
    }, []);

    // Check every slot whenever the selected date changes.
    useEffect(() => {
        if (!venue?.id || !bookingData.booking_date || timeSlots.length === 0) {
            setSlotAvailability({});
            setCheckingAvailability(false);
            setAvailabilityError("");
            return;
        }

        let active = true;

        const checkSlots = async () => {
            setCheckingAvailability(true);
            setAvailabilityError("");
            setSlotAvailability({});

            const results = await Promise.all(
                timeSlots.map(async (slot) => {
                    try {
                        const response = await api.post("bookings/check-availability/", {
                            venue: venue.id,
                            booking_date: bookingData.booking_date,
                            time_slot: slot.id,
                        });

                        return {
                            id: String(slot.id),
                            available: Boolean(response.data?.available),
                        };
                    } catch (error) {
                        console.error(`Availability check failed for slot ${slot.id}:`, error);
                        return { id: String(slot.id), available: null };
                    }
                })
            );

            if (!active) return;

            setSlotAvailability(
                Object.fromEntries(
                    results.map((result) => [result.id, { available: result.available }])
                )
            );

            if (results.some((result) => result.available === null)) {
                setAvailabilityError("We couldn't verify every slot. Refresh to try again.");
            }

            setCheckingAvailability(false);
        };

        checkSlots();
        return () => {
            active = false;
        };
    }, [venue?.id, bookingData.booking_date, timeSlots, availabilityRefresh]);

    const availableCount = timeSlots.filter(
        (slot) => slotAvailability[String(slot.id)]?.available === true
    ).length;

    const selectedSlot = timeSlots.find(
        (slot) => String(slot.id) === String(bookingData.time_slot)
    );

    const handleChange = (event) => {
        const { name, value } = event.target;
        setBookingData((previous) => ({
            ...previous,
            [name]: value,
            ...(name === "booking_date" ? { time_slot: "" } : {}),
        }));
        setBookingError("");

        if (name === "booking_date") {
            setSlotAvailability({});
            setAvailabilityError("");
        }
    };

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setShareMessage("Link copied");
            window.setTimeout(() => setShareMessage(""), 1800);
        } catch (error) {
            console.error("Share link copy failed:", error);
            setShareMessage("Copy unavailable in this browser");
            window.setTimeout(() => setShareMessage(""), 2200);
        }
    };

    const handleBooking = async (event) => {
        event.preventDefault();
        setBookingError("");

        if (!localStorage.getItem("access")) {
            navigate("/login");
            return;
        }

        if (!bookingData.booking_date || !bookingData.time_slot || !bookingData.guest_count) {
            setBookingError("Choose a date, an available time slot, and your guest count.");
            return;
        }

        const guestCount = Number(bookingData.guest_count);
        if (!Number.isInteger(guestCount) || guestCount < 1) {
            setBookingError("Guest count must be at least 1.");
            return;
        }

        if (venue.capacity && guestCount > Number(venue.capacity)) {
            setBookingError(`Guest count cannot exceed ${venue.capacity}.`);
            return;
        }

        if (bookingData.booking_date < minBookingDate) {
            setBookingError("Choose today or a future date.");
            return;
        }

        if (checkingAvailability) {
            setBookingError("Please wait while we check availability.");
            return;
        }

        if (slotAvailability[String(bookingData.time_slot)]?.available !== true) {
            setBookingError("Select a slot confirmed as available.");
            return;
        }

        try {
            setBookingLoading(true);
            const response = await api.post("bookings/check-availability/", {
                venue: venue.id,
                booking_date: bookingData.booking_date,
                time_slot: bookingData.time_slot,
            });

            if (!response.data?.available) {
                setSlotAvailability((previous) => ({
                    ...previous,
                    [String(bookingData.time_slot)]: { available: false },
                }));
                setBookingData((previous) => ({ ...previous, time_slot: "" }));
                setBookingError("This time slot was just booked. Please choose another slot.");
                return;
            }

            navigate("/checkout", {
                state: {
                    venueId: venue.id,
                    venueName: venue.name,
                    bookingDate: bookingData.booking_date,
                    guestCount: String(guestCount),
                    timeSlot: bookingData.time_slot,
                    amount: venue.price,
                },
            });
        } catch (error) {
            console.error("Final availability check failed:", error);
            setBookingError(
                error.response?.data?.error ||
                error.response?.data?.detail ||
                "We couldn't confirm availability. Please try again."
            );
        } finally {
            setBookingLoading(false);
        }
    };

    if (venueLoading || (!venue && !venueError)) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-[#f7f7f5] px-4 py-10 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl animate-pulse space-y-6">
                        <div className="h-4 w-32 rounded bg-gray-200" />
                        <div className="h-72 rounded-3xl bg-gray-200 sm:h-[430px]" />
                        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
                            <div className="space-y-4"><div className="h-32 rounded-2xl bg-gray-200" /><div className="h-48 rounded-2xl bg-gray-200" /></div>
                            <div className="h-[500px] rounded-3xl bg-gray-200" />
                        </div>
                    </div>
                </main>
            </>
        );
    }

    if (venueError || !venue) {
        return (
            <>
                <Navbar />
                <main className="flex min-h-[65vh] items-center justify-center bg-[#f7f7f5] px-4 py-12">
                    <div className="max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600"><Icon name="info" /></div>
                        <h1 className="mt-5 text-2xl font-black text-gray-950">Venue unavailable</h1>
                        <p className="mt-2 text-sm leading-6 text-gray-500">{venueError || "This venue could not be found."}</p>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                            <button onClick={() => window.location.reload()} className="rounded-xl bg-gray-950 px-5 py-3 text-sm font-bold text-white hover:bg-yellow-400 hover:text-gray-950">Try again</button>
                            <Link to="/venues" className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50">Browse venues</Link>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#f7f7f5] pb-12">
                <div className="mx-auto max-w-7xl px-3 pt-5 sm:px-6 sm:pt-8 lg:px-8">
                    {/* Breadcrumb and page actions */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
                        <Link to="/venues" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-gray-950">
                            <Icon name="back" className="h-4 w-4" />
                            All venues
                        </Link>
                        <button type="button" onClick={handleShare} className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-sm transition hover:border-yellow-300 hover:bg-yellow-50 sm:text-sm">
                            <Icon name="share" className="h-4 w-4" />
                            {shareMessage || "Share venue"}
                        </button>
                    </div>

                    {/* Premium hero */}
                    <section className="relative overflow-hidden rounded-[1.75rem] border border-gray-200 bg-gray-950 shadow-sm">
                        <div className="relative h-[300px] sm:h-[420px] lg:h-[500px]">
                            {imageUrl ? (
                                <img src={imageUrl} alt={venue.name} className="h-full w-full object-cover" />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-950 text-gray-500"><Icon name="image" className="h-14 w-14" /></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
                            <div className="absolute left-4 top-4 flex flex-wrap gap-2 sm:left-7 sm:top-7">
                                <span className="rounded-full border border-white/20 bg-black/40 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md">{venue.venue_type || "Event venue"}</span>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200/30 bg-green-500/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md"><span className="h-1.5 w-1.5 rounded-full bg-green-400" />Booking enquiries open</span>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
                                <div className="max-w-3xl">
                                    <p className="flex items-center gap-2 text-sm font-medium text-white/80 sm:text-base"><Icon name="pin" className="h-4 w-4 shrink-0" /> <span className="truncate">{venue.location}</span></p>
                                    <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">{venue.name}</h1>
                                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/85">
                                        <span className="inline-flex items-center gap-2"><Icon name="users" className="h-4 w-4" /> Up to {venue.capacity || "—"} guests</span>
                                        <span className="inline-flex items-center gap-2"><Icon name="calendar" className="h-4 w-4" /> Date-based availability</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Content + booking panel */}
                    <div className="mt-6 grid items-start gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_420px]">
                        <div className="min-w-0 space-y-5 sm:space-y-6">
                            {/* Intro cards */}
                            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="max-w-2xl">
                                        <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-yellow-600 sm:text-xs">Discover the space</p>
                                        <h2 className="mt-2 text-2xl font-black tracking-tight text-gray-950 sm:text-3xl">About this venue</h2>
                                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600 sm:text-base">{venue.description || "Contact the venue owner for more information about this space."}</p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2 rounded-2xl bg-yellow-50 px-4 py-3">
                                        <span className="text-xl font-black text-gray-950">₹{formatMoney(venue.price)}</span>
                                        <span className="text-xs font-medium text-gray-500">/ booking day</span>
                                    </div>
                                </div>
                            </section>

                            {/* Venue highlights */}
                            <section className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-700"><Icon name="users" /></div>
                                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">Guest capacity</p>
                                    <p className="mt-1 text-xl font-black text-gray-950">{venue.capacity ? Number(venue.capacity).toLocaleString("en-IN") : "Not specified"}</p>
                                    <p className="mt-1 text-sm text-gray-500">Plan your event for the right size of space.</p>
                                </div>
                                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-700"><Icon name="pin" /></div>
                                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-400">Venue location</p>
                                    <p className="mt-1 break-words text-xl font-black text-gray-950">{venue.location || "Not specified"}</p>
                                    {venue.address && <p className="mt-1 break-words text-sm leading-5 text-gray-500">{venue.address}</p>}
                                </div>
                            </section>

                            {/* Amenities */}
                            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-yellow-700"><Icon name="sparkle" /></div>
                                    <div>
                                        <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-yellow-600 sm:text-xs">Facilities</p>
                                        <h2 className="mt-1 text-2xl font-black text-gray-950">Amenities & features</h2>
                                        <p className="mt-1 text-sm text-gray-500">Explore what's included at this venue.</p>
                                    </div>
                                </div>
                                <div className="mt-6 flex flex-wrap gap-2.5">
                                    {Array.isArray(venue.amenities) && venue.amenities.length > 0 ? (
                                        venue.amenities.map((amenity) => (
                                            <span key={amenity.id ?? amenity.name} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-yellow-300 hover:bg-yellow-50">
                                                <Icon name="check" className="h-4 w-4 text-yellow-600" />
                                                {amenity.name}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-500">No amenities have been listed for this venue yet.</p>
                                    )}
                                </div>
                            </section>

                            {/* Helpful note */}
                            <section className="flex gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
                                <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                                <div>
                                    <p className="text-sm font-bold text-blue-950">Check availability before planning</p>
                                    <p className="mt-1 text-sm leading-6 text-blue-900/75">Availability is checked for the date and time slot you choose. The final booking request must still be confirmed by the server before the reservation is created.</p>
                                </div>
                            </section>
                        </div>

                        {/* Booking card */}
                        <aside className="min-w-0 lg:sticky lg:top-28">
                            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_18px_60px_-30px_rgba(17,24,39,0.28)]">
                                <div className="bg-gray-950 p-5 text-white sm:p-6">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">Plan your event</p>
                                    <div className="mt-3 flex items-end justify-between gap-3">
                                        <div>
                                            <p className="text-sm text-gray-400">Starting price</p>
                                            <p className="mt-1 text-3xl font-black">₹{formatMoney(venue.price)}<span className="ml-1 text-sm font-medium text-gray-400">/ day</span></p>
                                        </div>
                                        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-yellow-400"><Icon name="calendar" className="h-6 w-6" /></div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                                        <span className="text-xs text-gray-300">Selected date availability</span>
                                        <span className="text-xs font-bold text-yellow-300">
                                            {!bookingData.booking_date ? "Choose date" : checkingAvailability ? "Checking…" : availabilityError ? "Needs refresh" : `${availableCount} available`}
                                        </span>
                                    </div>
                                </div>

                                <form onSubmit={handleBooking} className="space-y-5 p-5 sm:p-6">
                                    {bookingError && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-5 text-red-700">{bookingError}</div>}

                                    {/* Date */}
                                    <div>
                                        <label htmlFor="booking_date" className="mb-2 block text-sm font-bold text-gray-800">Event date</label>
                                        <div className="relative">
                                            <Icon name="calendar" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                            <input
                                                id="booking_date"
                                                type="date"
                                                name="booking_date"
                                                min={minBookingDate}
                                                value={bookingData.booking_date}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-3 text-sm font-semibold text-gray-800 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                            />
                                        </div>
                                    </div>

                                    {/* Slots */}
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <label className="block text-sm font-bold text-gray-800">Choose a time slot</label>
                                            {bookingData.booking_date && !checkingAvailability && (
                                                <button type="button" onClick={() => setAvailabilityRefresh((value) => value + 1)} className="inline-flex items-center gap-1 text-xs font-bold text-yellow-700 hover:text-gray-950"><Icon name="refresh" className="h-3.5 w-3.5" /> Refresh</button>
                                            )}
                                        </div>

                                        {!bookingData.booking_date ? (
                                            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-4 text-sm leading-6 text-gray-500">Choose a date to see which time slots are available.</div>
                                        ) : slotsLoading ? (
                                            <div className="space-y-2"><div className="h-16 animate-pulse rounded-xl bg-gray-100" /><div className="h-16 animate-pulse rounded-xl bg-gray-100" /></div>
                                        ) : slotsError ? (
                                            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{slotsError}<button type="button" onClick={() => window.location.reload()} className="ml-1 font-bold underline">Retry</button></div>
                                        ) : timeSlots.length === 0 ? (
                                            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">No time slots are configured yet.</div>
                                        ) : (
                                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                                                {timeSlots.map((slot) => {
                                                    const slotResult = slotAvailability[String(slot.id)];
                                                    const available = slotResult?.available === true;
                                                    const booked = slotResult?.available === false;
                                                    const selected = String(bookingData.time_slot) === String(slot.id);
                                                    const waiting = checkingAvailability || !slotResult;
                                                    const unknown = !waiting && slotResult?.available === null;
                                                    let cardClass = "border-gray-200 bg-gray-50";
                                                    if (selected) cardClass = "border-yellow-400 bg-yellow-50 ring-2 ring-yellow-100";
                                                    else if (available) cardClass = "border-green-200 bg-green-50 hover:border-green-400";
                                                    else if (booked) cardClass = "border-red-200 bg-red-50";

                                                    return (
                                                        <button
                                                            key={slot.id}
                                                            type="button"
                                                            disabled={!available || checkingAvailability || waiting}
                                                            onClick={() => {
                                                                setBookingData((previous) => ({ ...previous, time_slot: String(slot.id) }));
                                                                setBookingError("");
                                                            }}
                                                            aria-pressed={selected}
                                                            className={`min-w-0 rounded-xl border p-3 text-left transition focus:outline-none focus:ring-4 focus:ring-yellow-100 disabled:cursor-not-allowed ${cardClass}`}
                                                        >
                                                            <div className="flex items-start justify-between gap-2">
                                                                <div className="min-w-0">
                                                                    <p className="truncate text-sm font-extrabold text-gray-900">{slot.name}</p>
                                                                    <p className="mt-1 text-xs text-gray-500">{formatTime(slot.start_time)}{slot.end_time ? ` – ${formatTime(slot.end_time)}` : ""}</p>
                                                                </div>
                                                                <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-extrabold ${waiting ? "bg-blue-100 text-blue-700" : available ? (selected ? "bg-yellow-200 text-yellow-900" : "bg-green-100 text-green-800") : booked ? "bg-red-100 text-red-700" : "bg-gray-200 text-gray-600"}`}>
                                                                    {waiting ? "Checking…" : available ? (selected ? "Selected" : "Available") : booked ? "Booked" : unknown ? "Unknown" : "Unavailable"}
                                                                </span>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        )}

                                        {availabilityError && <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"><p>{availabilityError}</p><button type="button" onClick={() => setAvailabilityRefresh((value) => value + 1)} className="mt-1 font-bold underline">Check again</button></div>}
                                    </div>

                                    {/* Guest count */}
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-3">
                                            <label htmlFor="guest_count" className="block text-sm font-bold text-gray-800">Number of guests</label>
                                            <span className="text-xs text-gray-400">Max {venue.capacity || "—"}</span>
                                        </div>
                                        <div className="relative">
                                            <Icon name="users" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                                            <input
                                                id="guest_count"
                                                type="number"
                                                name="guest_count"
                                                min="1"
                                                max={venue.capacity || undefined}
                                                step="1"
                                                inputMode="numeric"
                                                placeholder="Enter guest count"
                                                value={bookingData.guest_count}
                                                onChange={handleChange}
                                                required
                                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm font-semibold text-gray-800 outline-none transition focus:border-yellow-400 focus:bg-white focus:ring-4 focus:ring-yellow-100"
                                            />
                                        </div>
                                    </div>

                                    {/* Summary */}
                                    <div className="rounded-2xl border border-yellow-100 bg-yellow-50/80 p-4">
                                        <div className="flex items-center justify-between gap-3 text-sm">
                                            <span className="text-gray-600">Venue price</span>
                                            <span className="font-extrabold text-gray-950">₹{formatMoney(venue.price)}</span>
                                        </div>
                                        {bookingData.booking_date && <div className="mt-3 flex items-start justify-between gap-3 border-t border-yellow-200/70 pt-3 text-sm">
                                            <span className="text-gray-600">Date & time</span>
                                            <span className="text-right font-bold text-gray-900">{bookingData.booking_date}{selectedSlot ? <><br />{selectedSlot.name}</> : <><br /><span className="font-medium text-gray-500">Select a slot</span></>}</span>
                                        </div>}
                                        <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-gray-500"><Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />Payment is completed securely at checkout. Availability is checked again before continuing.</p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={bookingLoading || checkingAvailability || !bookingData.booking_date || !bookingData.time_slot || slotAvailability[String(bookingData.time_slot)]?.available !== true}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-4 text-sm font-black text-gray-950 shadow-sm transition hover:bg-yellow-300 focus:outline-none focus:ring-4 focus:ring-yellow-200 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 disabled:shadow-none"
                                    >
                                        {bookingLoading ? "Confirming availability…" : "Continue to checkout"}
                                        {!bookingLoading && <Icon name="arrow" className="h-4 w-4" />}
                                    </button>
                                    <p className="text-center text-[11px] leading-5 text-gray-400">No booking is created on this page. Review your details at checkout before payment.</p>
                                </form>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </>
    );
}

export default VenueDetailsPage;
