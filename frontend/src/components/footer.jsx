import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaArrowRight,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="mt-20 bg-gray-950 text-white">

            {/* ================================================= */}
            {/* MAIN FOOTER */}
            {/* ================================================= */}

            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">

                <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

                    {/* ================================================= */}
                    {/* BRAND */}
                    {/* ================================================= */}

                    <div>

                        <Link
                            to="/"
                            className="group inline-flex items-center gap-3"
                        >

                            {/* Logo */}
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-gray-950 shadow-lg transition duration-300 group-hover:scale-105">

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-6 w-6"
                                >
                                    <path
                                        d="M4 10L12 4L20 10"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="M6 9.5V20H18V9.5"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="M10 20V14H14V20"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>

                            </div>


                            {/* Brand */}
                            <div>

                                <h2 className="text-2xl font-extrabold tracking-tight">
                                    Book<span className="text-yellow-400">
                                        MyVenue
                                    </span>
                                </h2>

                                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-gray-500">
                                    FIND • BOOK • CELEBRATE
                                </p>

                            </div>

                        </Link>


                        <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
                            Find and book the perfect venue for weddings,
                            parties, meetings, celebrations and unforgettable
                            moments across Kerala.
                        </p>


                        {/* Social */}
                        <div className="mt-7 flex items-center gap-3">

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-gray-950"
                            >
                                <FaFacebookF className="text-sm" />
                            </a>

                            <a
                                href="#"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-gray-950"
                            >
                                <FaInstagram className="text-sm" />
                            </a>

                            <a
                                href="#"
                                aria-label="Twitter"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-gray-950"
                            >
                                <FaTwitter className="text-sm" />
                            </a>

                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900 text-gray-400 transition hover:border-yellow-400 hover:bg-yellow-400 hover:text-gray-950"
                            >
                                <FaLinkedinIn className="text-sm" />
                            </a>

                        </div>

                    </div>


                    {/* ================================================= */}
                    {/* QUICK LINKS */}
                    {/* ================================================= */}

                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                            Quick Links
                        </h3>

                        <div className="mt-5 space-y-3">

                            <Link
                                to="/"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Home
                            </Link>

                            <Link
                                to="/venues"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Explore Venues
                            </Link>

                            <Link
                                to="/my-bookings"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                My Bookings
                            </Link>

                            <Link
                                to="/login"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Create Account
                            </Link>

                        </div>

                    </div>


                    {/* ================================================= */}
                    {/* FOR OWNERS */}
                    {/* ================================================= */}

                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                            For Venue Owners
                        </h3>

                        <div className="mt-5 space-y-3">

                            <Link
                                to="/owner/become-owner"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Become an Owner
                            </Link>

                            <Link
                                to="/owner/dashboard"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Owner Dashboard
                            </Link>

                            <Link
                                to="/owner/add-venue"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                List Your Venue
                            </Link>

                            <Link
                                to="/owner/bookings"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
                            >
                                <FaArrowRight className="text-[9px] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                Manage Bookings
                            </Link>

                        </div>


                        {/* Owner CTA */}
                        <Link
                            to="/owner/become-owner"
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-yellow-300"
                        >
                            List Your Venue

                            <FaArrowRight className="text-xs" />
                        </Link>

                    </div>


                    {/* ================================================= */}
                    {/* CONTACT */}
                    {/* ================================================= */}

                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                            Contact Us
                        </h3>

                        <div className="mt-5 space-y-4">

                            {/* Location */}
                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-yellow-400">
                                    <FaMapMarkerAlt className="text-sm" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Location
                                    </p>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Kannur, Kerala, India
                                    </p>
                                </div>

                            </div>


                            {/* Phone */}
                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-yellow-400">
                                    <FaPhoneAlt className="text-sm" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Phone
                                    </p>

                                    <p className="mt-1 text-sm text-gray-400">
                                        +91 98765 43210
                                    </p>
                                </div>

                            </div>


                            {/* Email */}
                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-yellow-400">
                                    <FaEnvelope className="text-sm" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        Email
                                    </p>

                                    <p className="mt-1 truncate text-sm text-gray-400">
                                        support@bookmyvenue.com
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            {/* ================================================= */}
            {/* BOTTOM BAR */}
            {/* ================================================= */}

            <div className="border-t border-gray-800">

                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

                    <p className="text-center text-xs text-gray-500 md:text-left">
                        © {new Date().getFullYear()}{" "}
                        <span className="font-semibold text-gray-300">
                            BookMyVenue
                        </span>
                        . All rights reserved.
                    </p>

                    <div className="flex items-center justify-center gap-5 text-xs text-gray-500">

                        <Link
                            to="/"
                            className="transition hover:text-yellow-400"
                        >
                            Privacy
                        </Link>

                        <Link
                            to="/"
                            className="transition hover:text-yellow-400"
                        >
                            Terms
                        </Link>

                        <Link
                            to="/"
                            className="transition hover:text-yellow-400"
                        >
                            Help
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;