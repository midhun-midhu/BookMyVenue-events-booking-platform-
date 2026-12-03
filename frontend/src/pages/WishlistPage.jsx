import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";

const API_ORIGIN = "http://127.0.0.1:8000";

function Icon({ name, className = "h-5 w-5", filled = false, style }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    heart: (
      <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
        fill={filled ? "currentColor" : "none"}
      />
    ),
    building: (
      <>
        <path d="M3 21h18M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
      </>
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      {...common}
      aria-hidden="true"
    >
      {icons[name] || icons.building}
    </svg>
  );
}

function getImageUrl(image) {
  if (!image || typeof image !== "string") return "";
  if (/^https?:\/\//i.test(image)) return image;

  return `${API_ORIGIN}${image.startsWith("/") ? image : `/${image}`}`;
}

function VenueImage({ image, name }) {
  const [failed, setFailed] = useState(!image);
  const src = getImageUrl(image);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-100 to-yellow-50 text-yellow-600">
        <div className="flex flex-col items-center gap-2">
          <Icon name="building" className="h-12 w-12" />
          <span className="text-xs font-medium text-gray-500">
            Image unavailable
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name || "Venue"}
      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function WishlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [error, setError] = useState("");

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    setError("");

    if (!localStorage.getItem("access")) {
      setItems([]);
      setError("Please log in to view your wishlist.");
      setLoading(false);
      return;
    }

    try {
      const response = await api.get("wishlist/");
      const data = response.data;

      setItems(
        Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : []
      );
    } catch (err) {
      console.error("Wishlist loading error:", err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Unable to load your wishlist. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const removeVenue = async (venueId) => {
    setRemovingId(venueId);
    setError("");

    try {
      await api.delete(`wishlist/${venueId}/`);

      setItems((current) =>
        current.filter(
          (item) => Number(item.venue) !== Number(venueId)
        )
      );
    } catch (err) {
      console.error("Wishlist removal error:", err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.error ||
          "Unable to remove this venue. Please try again."
      );
    } finally {
      setRemovingId(null);
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price || 0));

  const isLoggedOut = !localStorage.getItem("access");

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-gray-950">
                <Icon name="heart" className="h-6 w-6" />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
                  Your collection
                </p>

                <h1 className="text-3xl font-extrabold text-gray-950">
                  My Wishlist
                </h1>
              </div>
            </div>

            <p className="text-gray-500">
              Keep your favourite venues in one place and find the perfect
              location for your special occasion.
            </p>
          </div>

          {loading ? (
            <div className="py-20 text-center text-gray-500">
              Loading your wishlist...
            </div>
          ) : isLoggedOut ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
              <Icon
                name="heart"
                className="mx-auto mb-4 h-10 w-10 text-yellow-500"
              />

              <h2 className="text-xl font-bold text-gray-900">
                Log in to see your wishlist
              </h2>

              <p className="mt-2 text-gray-500">
                Sign in to view and manage your saved venues.
              </p>

              <Link
                to="/login"
                className="mt-5 inline-flex rounded-xl bg-gray-950 px-6 py-3 font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"
              >
                Log In
              </Link>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}

              <button
                onClick={loadWishlist}
                className="ml-3 font-bold underline"
              >
                Retry
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-50 text-yellow-500">
                <Icon name="heart" className="h-8 w-8" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Your wishlist is empty
              </h2>

              <p className="mt-2 text-gray-500">
                Explore venues and save the ones you love.
              </p>

              <Link
                to="/venues"
                className="mt-6 inline-flex rounded-xl bg-yellow-400 px-6 py-3 font-bold text-gray-950 transition hover:bg-yellow-500"
              >
                Explore Venues
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  <span className="font-bold text-gray-900">
                    {items.length}
                  </span>{" "}
                  saved {items.length === 1 ? "venue" : "venues"}
                </p>

                <Link
                  to="/venues"
                  className="text-sm font-semibold text-gray-800 transition hover:text-yellow-600"
                >
                  Explore more venues →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => {
                  const venueId = item.venue?.id ?? item.venue;

                  const venueName =
                    item.venue_name ||
                    item.venue?.name ||
                    `Venue #${venueId}`;

                  const image =
                    item.venue_image ||
                    item.image ||
                    item.venue?.image ||
                    "";

                  const location =
                    item.venue_location ||
                    item.venue?.location ||
                    "Location not available";

                  const price =
                    item.venue_price ?? item.venue?.price ?? 0;

                  return (
                    <article
                      key={item.id}
                      className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
                    >
                      <div className="relative h-64 overflow-hidden bg-gray-100">
                        <VenueImage
                          image={image}
                          name={venueName}
                        />

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                          <h2 className="truncate text-xl font-bold text-white">
                            {venueName}
                          </h2>

                          <p className="mt-1 truncate text-sm text-white/80">
                            {location}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeVenue(venueId)}
                          disabled={removingId === venueId}
                          aria-label={`Remove ${venueName} from wishlist`}
                          title="Remove from wishlist"
                          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/95 text-rose-500 shadow-md hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                          style={{
                            animation: "none",
                            transition: "none",
                            transform: "none",
                          }}
                        >
                          {removingId === venueId ? (
                            <span className="text-xs">...</span>
                          ) : (
                            <Icon
                              name="heart"
                              filled
                              className="h-5 w-5"
                              style={{
                                animation: "none",
                                transition: "none",
                                transform: "none",
                              }}
                            />
                          )}
                        </button>
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-medium text-gray-400">
                          Starting from
                        </p>

                        <p className="mt-1 text-2xl font-extrabold text-gray-950">
                          {formatPrice(price)}{" "}
                          <span className="text-xs font-medium text-gray-400">
                            /day
                          </span>
                        </p>

                        <Link
                          to={`/venues/${venueId}`}
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"
                        >
                          View Venue
                          <Icon name="arrow" className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}