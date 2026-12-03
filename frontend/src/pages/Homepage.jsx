import { useEffect, useState } from "react";

import axios from "axios";

import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

import Navbar from "../components/Navbar";

import Footer from "../components/footer";

const API_ORIGIN = "http://127.0.0.1:8000";
    // Matching the clean outline icon style used in VenueDetailsPage.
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

function HeartIcon({ active = false, className = "h-5 w-5" }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            fill={active ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
    );
}

function HomePage() {

    const [venues, setVenues] = useState([]);

    const [search, setSearch] = useState("");

    const [location, setLocation] = useState("");

    const [locations, setLocations] = useState([]);
    const navigate = useNavigate();
    const [wishlistIds, setWishlistIds] = useState(() => new Set());
    const [wishlistBusyIds, setWishlistBusyIds] = useState(() => new Set());
    const [wishlistError, setWishlistError] = useState("");
    // Fetch venues whenever the search text or location changes.
    useEffect(() => {

        const loadVenues = async () => {

            try {

                const response = await axios.get(`${API_ORIGIN}/api/venues/`, {

                    params: { search, location },

                });

                setVenues(Array.isArray(response.data) ? response.data : []);

            } catch (error) {

                console.error("Venue fetch error:", error);

                setVenues([]);

            }

        };

        loadVenues();

    }, [search, location]);
    // Fetch locations for the location filter.
    useEffect(() => {

        const loadLocations = async () => {

            try {

                const response = await axios.get(

                    `${API_ORIGIN}/api/venues/locations/`

                );

                setLocations(Array.isArray(response.data) ? response.data : []);

            } catch (error) {

                console.error("Location fetch error:", error);

                setLocations([]);

            }

        };

        loadLocations();
    }, []);

    // Load saved venue IDs for the logged-in customer.
    useEffect(() => {
        let cancelled = false;

        const loadWishlist = async () => {
            if (!localStorage.getItem("access")) {
                setWishlistIds(new Set());
                return;
            }

            try {
                const response = await api.get("wishlist/");
                const items = Array.isArray(response.data) ? response.data : [];

                if (!cancelled) {
                    setWishlistIds(
                        new Set(items.map((item) => Number(item.venue)))
                    );
                }
            } catch (error) {
                console.error("Wishlist fetch error:", error);
            }
        };

        loadWishlist();

        return () => {
            cancelled = true;
        };
    }, []);

    const handleWishlistToggle = async (event, venueId) => {
        event.preventDefault();
        event.stopPropagation();

        if (!localStorage.getItem("access")) {
            navigate("/login");
            return;
        }

        const id = Number(venueId);
        if (wishlistBusyIds.has(id)) return;

        const isSaved = wishlistIds.has(id);
        setWishlistError("");
        setWishlistBusyIds((current) => new Set(current).add(id));

        try {
            if (isSaved) {
                await api.delete(`wishlist/${id}/`);
                setWishlistIds((current) => {
                    const next = new Set(current);
                    next.delete(id);
                    return next;
                });
            } else {
                await api.post("wishlist/", { venue: id });
                setWishlistIds((current) => new Set(current).add(id));
            }
        } catch (error) {
            console.error("Wishlist update error:", error);
            setWishlistError(
                error.response?.data?.detail ||
                    error.response?.data?.error ||
                    "Could not update your wishlist. Please try again."
            );
        } finally {
            setWishlistBusyIds((current) => {
                const next = new Set(current);
                next.delete(id);
                return next;
            });
        }
    };

    return (

        <>

            <Navbar />

            <main className="bg-slate-50">

                {/* HERO */}

                <section className="relative overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-slate-100">

                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-yellow-200/40 blur-3xl" />

                    <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-yellow-100/50 blur-3xl" />

                    <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

                        <div className="mx-auto max-w-4xl text-center">

                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm">

                                <span className="h-2 w-2 rounded-full bg-yellow-400" />

                                Find the perfect place for your special moments

                            </div>

                            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">

                                Find Your{" "}

                                <span className="text-yellow-500">Perfect Venue</span>

                            </h1>

                            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">

                                Discover beautiful halls, auditoriums, wedding venues,

                                resorts and more. Find a place that perfectly matches

                                your special occasion.

                            </p>

                            {/* SEARCH BOX */}

                            <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-gray-200 bg-white p-3 shadow-xl shadow-gray-200/50">

                                <div className="flex flex-col gap-3 md:flex-row">

                                    {/* Location filter */}

                                    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 md:w-56">

                                        <Icon name="pin" className="h-5 w-5 shrink-0 text-yellow-500" />

                                        <select

                                            value={location}

                                            onChange={(e) => setLocation(e.target.value)}

                                            className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none"

                                            aria-label="Filter by location"

                                        >

                                            <option value="">All Locations</option>

                                            {locations.map((loc) => (

                                                <option key={loc} value={loc}>

                                                    {loc}

                                                </option>

                                            ))}

                                        </select>

                                    </div>

                                    {/* Search field */}

                                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">

                                        <Icon name="search" className="h-5 w-5 shrink-0 text-yellow-500" />

                                        <input

                                            type="text"

                                            placeholder="Search for a venue..."

                                            value={search}

                                            onChange={(e) => setSearch(e.target.value)}

                                            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"

                                            aria-label="Search venues"

                                        />

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* POPULAR LOCATIONS */}

                <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">

                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">

                        <div>

                            <p className="text-sm font-semibold uppercase tracking-wider text-yellow-500">

                                Explore

                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-gray-900">

                                Popular Locations

                            </h2>

                        </div>

                    </div>

                    <div className="mt-4 flex flex-wrap gap-3">

                        {locations.slice(0, 6).map((loc) => (

                            <button

                                key={loc}

                                type="button"

                                onClick={() => setLocation(loc)}

                                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${

                                    location === loc

                                        ? "border-yellow-400 bg-yellow-400 text-gray-900"

                                        : "border-gray-200 bg-white text-gray-600 hover:border-yellow-300 hover:bg-yellow-50 hover:text-gray-900"

                                }`}

                            >

                                {loc}

                            </button>

                        ))}

                    </div>

                </section>

                {/* FEATURED VENUES */}

                <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <div>

                            <div className="mb-3 flex items-center gap-2">

                                <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">

                                    Explore

                                </p>

                            </div>

                            <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">

                                Featured Venues

                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">

                                Discover beautiful venues for weddings, celebrations,

                                corporate events and unforgettable moments.

                            </p>

                        </div>

                        <div className="flex items-center gap-4">

                            <span className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-500">

                                {venues.length} venue{venues.length !== 1 ? "s" : ""}

                            </span>

                            <Link

                                to="/venues"

                                className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-yellow-400 hover:bg-yellow-50 sm:inline-flex"

                            >

                                View all

                                <Icon name="arrow" className="h-4 w-4" />

                            </Link>

                        </div>

                    </div>

                    {/* Wishlist feedback */}
                    {wishlistError && (
                        <div
                            role="alert"
                            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {wishlistError}
                        </div>
                    )}

                    {/* Venue cards */}

                    <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {venues.length > 0 ? (

                            venues.map((venue) => (

                                <article

                                    key={venue.id}

                                    className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-2xl"

                                >

                                    <div className="relative h-72 overflow-hidden">

                                        <img

                                            src={venue.image?.startsWith("http") ? venue.image : `${API_ORIGIN}${venue.image || ""}`}

                                            alt={venue.name}

                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"

                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                        <div className="absolute left-4 top-4">

                                            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">

                                                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

                                                Available

                                            </span>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={(event) => handleWishlistToggle(event, venue.id)}
                                            disabled={wishlistBusyIds.has(Number(venue.id))}
                                            aria-label={
                                                wishlistIds.has(Number(venue.id))
                                                    ? `Remove ${venue.name} from wishlist`
                                                    : `Add ${venue.name} to wishlist`
                                            }
                                            aria-pressed={wishlistIds.has(Number(venue.id))}
                                            title={
                                                wishlistIds.has(Number(venue.id))
                                                    ? "Remove from wishlist"
                                                    : "Add to wishlist"
                                            }
                                            className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 ${
                                                wishlistIds.has(Number(venue.id))
                                                    ? "border-rose-200 bg-rose-50 text-rose-600"
                                                    : "border-white/70 bg-white/95 text-gray-700 hover:border-rose-200 hover:text-rose-500"
                                            }`}
                                        >
                                            <HeartIcon
                                                active={wishlistIds.has(Number(venue.id))}
                                                className="h-5 w-5"
                                            />
                                        </button>

                                        <div className="absolute bottom-0 left-0 right-0 p-5">

                                            <h3 className="text-xl font-bold text-white">

                                                {venue.name}

                                            </h3>

                                            <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">

                                                <Icon name="pin" className="h-4 w-4 shrink-0" />

                                                <span className="truncate">{venue.location}</span>

                                            </p>

                                        </div>

                                    </div>

                                    <div className="p-5">

                                        <div className="grid grid-cols-2 gap-3">

                                            {/* Capacity */}

                                            <div className="rounded-2xl bg-gray-50 p-3.5 transition group-hover:bg-yellow-50">

                                                <div className="flex items-center gap-2">

                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-yellow-600 shadow-sm">

                                                        <Icon name="users" className="h-4 w-4" />

                                                    </div>

                                                    <div className="min-w-0">

                                                        <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">

                                                            Capacity

                                                        </p>

                                                        <p className="mt-0.5 truncate text-sm font-bold text-gray-900">

                                                            {venue.capacity} guests

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                            {/* Venue type */}

                                            <div className="rounded-2xl bg-gray-50 p-3.5 transition group-hover:bg-yellow-50">

                                                <div className="flex items-center gap-2">

                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-yellow-600 shadow-sm">

                                                        <Icon name="building" className="h-4 w-4" />

                                                    </div>

                                                    <div className="min-w-0">

                                                        <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">

                                                            Type

                                                        </p>

                                                        <p className="mt-0.5 truncate text-sm font-bold text-gray-900">

                                                            {venue.venue_type || "Venue"}

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="mt-5 flex items-end justify-between gap-4 border-t border-gray-100 pt-5">

                                            <div>

                                                <p className="text-xs font-medium text-gray-400">

                                                    Starting from

                                                </p>

                                                <div className="mt-1 flex items-baseline gap-1">

                                                    <span className="text-2xl font-extrabold text-gray-950">

                                                        ₹{Number(venue.price || 0).toLocaleString("en-IN")}

                                                    </span>

                                                    <span className="text-xs text-gray-400">/day</span>

                                                </div>

                                            </div>

                                            <Link

                                                to={`/venues/${venue.id}`}

                                                className="inline-flex items-center gap-2 rounded-xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-yellow-400 hover:text-gray-950 sm:px-5"

                                            >

                                                View Venue

                                                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />

                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            ))

                        ) : (

                            <div className="col-span-full rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-yellow-600">

                                    <Icon name="building" className="h-8 w-8" />

                                </div>

                                <h3 className="mt-5 text-xl font-bold text-gray-900">

                                    No venues found

                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">

                                    We couldn't find any venues matching your search.

                                    Try another location or search term.

                                </p>

                                <button

                                    type="button"

                                    onClick={() => {

                                        setSearch("");

                                        setLocation("");

                                    }}

                                    className="mt-6 rounded-xl bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"

                                >

                                    Clear Search

                                </button>

                            </div>

                        )}

                    </div>

                    {/* Mobile View All */}

                    {venues.length > 0 && (

                        <div className="mt-7 text-center sm:hidden">

                            <Link

                                to="/venues"

                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-yellow-400 hover:bg-yellow-50"

                            >

                                View all venues

                                <Icon name="arrow" className="h-4 w-4" />

                            </Link>

                        </div>

                    )}

                </section>

                {/* WHY BOOKMYVENUE */}

                <section className="border-y border-gray-200 bg-white" id="why-bookmyvenue">

                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

                        <div className="text-center">

                            <p className="text-sm font-semibold uppercase tracking-wider text-yellow-500">

                                Why BookMyVenue

                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-gray-900">

                                Everything you need to book with confidence

                            </h2>

                        </div>

                        <div className="mt-12 grid gap-8 md:grid-cols-3">

                            <div className="rounded-2xl bg-slate-50 p-7 text-center">

                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">

                                    <Icon name="search" className="h-7 w-7" />

                                </div>

                                <h3 className="mt-5 text-lg font-bold text-gray-900">

                                    Easy Discovery

                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">

                                    Search and discover venues based on location and

                                    your event requirements.

                                </p>

                            </div>

                            <div className="rounded-2xl bg-slate-50 p-7 text-center">

                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">

                                    <Icon name="check" className="h-7 w-7" />

                                </div>

                                <h3 className="mt-5 text-lg font-bold text-gray-900">

                                    Simple Booking

                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">

                                    Check availability, choose your date and book

                                    your preferred venue easily.

                                </p>

                            </div>

                            <div className="rounded-2xl bg-slate-50 p-7 text-center">

                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">

                                    <Icon name="shield" className="h-7 w-7" />

                                </div>

                                <h3 className="mt-5 text-lg font-bold text-gray-900">

                                    Secure Payments

                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">

                                    Enjoy a secure and reliable booking experience

                                    from start to finish.

                                </p>

                            </div>

                        </div>

                    </div>

                </section>

                {/* BECOME OWNER */}

                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

                    <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-6 py-14 text-center sm:px-12 lg:px-20">

                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-yellow-400/20 blur-2xl" />

                        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-yellow-400/10 blur-2xl" />

                        <div className="relative">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-gray-950">

                                <Icon name="building" className="h-8 w-8" />

                            </div>

                            <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">

                                Own a Hall or Auditorium?

                            </h2>

                            <p className="mx-auto mt-4 max-w-2xl text-gray-300">

                                Join BookMyVenue as a venue owner and start receiving

                                booking requests from customers across Kerala.

                            </p>

                            <Link

                                to="/owner/become-owner"

                                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 font-semibold text-gray-900 transition hover:bg-yellow-300"

                            >

                                Become a Venue Owner

                                <Icon name="arrow" className="h-4 w-4" />

                            </Link>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />

        </>

    );

}

export default HomePage;