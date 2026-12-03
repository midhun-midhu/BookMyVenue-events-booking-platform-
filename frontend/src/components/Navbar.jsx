import { useEffect, useRef, useState } from "react";

import { Link, NavLink, useNavigate } from "react-router-dom";

import api from "../services/api";

// Reusable icons styled to match the SVG outline icons used on CheckoutPage.
function NavbarIcon({ name, className = "h-5 w-5" }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
    };

    const paths = {
        user: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21a7 7 0 0 1 14 0" />
            </>
        ),
        calendar: (
            <>
                <rect x="3.5" y="5" width="17" height="16" rx="2" />
                <path d="M7.5 3v4M16.5 3v4M3.5 10h17" />
            </>
        ),
        lock: (
            <>
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
            </>
        ),
        building: (
            <>
                <path d="M3 21h18M5 21V7l7-4 7 4v14" />
                <path d="M9 21v-6h6v6M9 9h.01M15 9h.01M9 12h.01M15 12h.01" />
            </>
        ),
        shield: (
            <>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
        logout: (
            <>
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
            </>
        ),
        arrowRight: <path d="M5 12h14m-6-6 6 6-6 6" />,
    };

    return (
        <svg viewBox="0 0 24 24" className={className} {...common} aria-hidden="true">
            {paths[name] || paths.arrowRight}
        </svg>
    );
}




function Navbar() {

    const navigate = useNavigate();



    const [accountOpen, setAccountOpen] = useState(false);

    const [mobileOpen, setMobileOpen] = useState(false);

    const [user, setUser] = useState(null);



    const accountRef = useRef(null);



    const token = localStorage.getItem("access");

    const isOwner = localStorage.getItem("isOwner") === "true";

    const isAdmin = localStorage.getItem("isAdmin") === "true";



const handleLogout = () => {
  // Clear authentication data
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("isOwner");
  localStorage.removeItem("isAdmin");

  // Reset Navbar state
  setUser(null);
  setAccountOpen(false);
  setMobileOpen(false);

  // Redirect to Home and fully refresh the app
  window.location.replace("/");
};





    useEffect(() => {

    const loadUser = async () => {

        if (!token) {

            setUser(null);

            return;

        }



        try {

            const response = await api.get("auth/profile/");

            setUser(response.data);

        } catch (error) {

            console.log("Profile fetch error:", error);

        }

    };



    loadUser();

}, [token]);



    // Close dropdown when clicking outside

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (

                accountRef.current &&

                !accountRef.current.contains(event.target)

            ) {

                setAccountOpen(false);

            }

        };



        document.addEventListener("mousedown", handleClickOutside);



        return () => {

            document.removeEventListener(

                "mousedown",

                handleClickOutside

            );

        };

    }, []);



    const navLinkClass = ({ isActive }) =>

        `relative px-1 py-2 text-sm font-medium transition duration-200 ${

            isActive

                ? "text-gray-950"

                : "text-gray-500 hover:text-gray-950"

        }`;



    return (

        <header className="sticky top-0 z-50 px-4 pt-4">



            <nav className="mx-auto max-w-7xl rounded-2xl border border-gray-200/80 bg-white/90 shadow-lg shadow-gray-200/30 backdrop-blur-xl">



                <div className="px-5 sm:px-7">



                    <div className="relative flex h-[72px] items-center justify-between">



                        {/* ================================================= */}

                        {/* LOGO */}

                        {/* ================================================= */}



                        <Link

                            to="/"

                            className="group flex items-center gap-3"

                        >



                            {/* Logo icon */}

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-950 shadow-md transition duration-300 group-hover:rotate-3 group-hover:scale-105">



                                <svg

                                    viewBox="0 0 24 24"

                                    fill="none"

                                    className="h-5 w-5 text-yellow-400"

                                >

                                    <path

                                        d="M3 21V9L12 3L21 9V21"

                                        stroke="currentColor"

                                        strokeWidth="2"

                                        strokeLinecap="round"

                                        strokeLinejoin="round"

                                    />



                                    <path

                                        d="M8 21V13H16V21"

                                        stroke="currentColor"

                                        strokeWidth="2"

                                        strokeLinecap="round"

                                        strokeLinejoin="round"

                                    />



                                    <path

                                        d="M3 9L12 15L21 9"

                                        stroke="currentColor"

                                        strokeWidth="1.5"

                                        strokeLinecap="round"

                                        strokeLinejoin="round"

                                        opacity="0.5"

                                    />



                                </svg>



                            </div>



                            <div className="hidden lg:block">



                                <div className="text-xl font-extrabold tracking-tight text-gray-950">

                                    Book<span className="text-yellow-500">

                                        MyVenue

                                    </span>

                                </div>



                                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-gray-400">

                                    Find • Book • Celebrate

                                </p>



                            </div>



                        </Link>





                        {/* MOBILE BUSINESS NAME */}



                        <div className="absolute left-1/2 -translate-x-1/2 text-center lg:hidden">

                            <div className="whitespace-nowrap text-lg font-extrabold leading-none tracking-tight">

                                <span className="text-gray-950">

                                    Book

                                </span>



                                <span className="text-yellow-500">

                                    MyVenue

                                </span>

                            </div>



                            <p className="mt-1 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.18em] text-gray-400">

                                FIND • BOOK • CELEBRATE

                            </p>

                        </div>





                        {/* ================================================= */}

                        {/* DESKTOP NAVIGATION */}

                        {/* ================================================= */}



                        <div className="hidden items-center gap-8 lg:flex">



                            <NavLink

                                to="/"

                                className={navLinkClass}

                            >

                                Home

                            </NavLink>



                            <NavLink

                                to="/venues"

                                className={navLinkClass}

                            >

                                Venues

                            </NavLink>



                            <a

                                href="#why-bookmyvenue"

                                className="px-1 py-2 text-sm font-medium text-gray-500 transition hover:text-gray-950"

                            >

                                Why Us

                            </a>



                            <NavLink

                                to="/about"

                                className={navLinkClass}

                            >

                                About

                            </NavLink>



                        </div>





                        {/* ================================================= */}

                        {/* RIGHT SIDE */}

                        {/* ================================================= */}



                        <div className="hidden items-center gap-3 lg:flex">



                            {/* Owner button */}

                            {!isOwner && !isAdmin ? (

                                <Link

                                    to="/owner/become-owner"

                                    className="group flex items-center gap-2 rounded-xl border border-yellow-200 bg-yellow-50 px-4 py-2.5 text-sm font-semibold text-gray-900 transition duration-300 hover:border-yellow-300 hover:bg-yellow-100"

                                >

                                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-yellow-400 text-xs"><svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" /></svg>

                                    </span>



                                    Become an Owner

                                </Link>

                            ) : isOwner ? (

                                <Link

                                    to="/owner/dashboard"

                                    className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"

                                >

                                    Owner Dashboard

                                </Link>

                            ) : null}





                            {/* ================================================= */}

                            {/* ACCOUNT DROPDOWN */}

                            {/* ================================================= */}



                            {token ? (



                                <div

                                    ref={accountRef}

                                    className="relative"

                                >



                                    <button

                                        onClick={() =>

                                            setAccountOpen(!accountOpen)

                                        }

                                        className={`flex items-center gap-3 rounded-xl border px-3 py-2 transition duration-200 ${

                                            accountOpen

                                                ? "border-yellow-300 bg-yellow-50"

                                                : "border-gray-200 bg-white hover:border-gray-300"

                                        }`}

                                    >



                                        {/* Avatar */}



                                        <div className="hidden text-left xl:block">



                                            <p className="text-xs font-medium text-gray-400">

                                                Welcome back

                                            </p>



                                            <p className="text-sm font-semibold text-gray-900">

                                                {user?.username || "My Account"}

                                            </p>

                                        </div>



                                        <svg

                                            className={`h-4 w-4 text-gray-500 transition-transform duration-200 ${

                                                accountOpen

                                                    ? "rotate-180"

                                                    : ""

                                            }`}

                                            fill="none"

                                            viewBox="0 0 24 24"

                                            stroke="currentColor"

                                        >

                                            <path

                                                strokeLinecap="round"

                                                strokeLinejoin="round"

                                                strokeWidth="2"

                                                d="M19 9l-7 7-7-7"

                                            />

                                        </svg>



                                    </button>





                                    {/* ================================================= */}

                                    {/* DROPDOWN */}

                                    {/* ================================================= */}



                                    {accountOpen && (



                                        <div className="absolute right-0 mt-3 w-80 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-300/30">



                                            {/* Account Header */}

                                            <div className="relative overflow-hidden bg-gray-950 px-5 py-5">



                                                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-yellow-400/20 blur-2xl"></div>



                                                <div className="relative flex items-center gap-3">



                                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 font-bold text-yellow-950">

                                                        {user?.username

                                                            ? user.username.charAt(0).toUpperCase()

                                                            : "U"}

                                                    </div>



                                                    <div>



                                                        <p className="text-sm font-semibold text-yellow-50">

                                                            {user?.username || "My Account"}

                                                        </p>



                                                        <p className="mt-0.5 text-xs text-gray-400">

                                                            Manage your BookMyVenue account

                                                        </p>



                                                    </div>



                                                </div>



                                            </div>





                                            {/* Menu */}

                                            <div className="p-2">



                                                {/* Profile */}

                                                <Link

                                                    to="/profile"

                                                    onClick={() =>

                                                        setAccountOpen(false)

                                                    }

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition group-hover:bg-yellow-100">

                                                        <NavbarIcon name="user" className="h-5 w-5" />

                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            Profile

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            Your personal information

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>

                                                <Link
                                                    to="/wishlist"
                                                    onClick={() => {
                                                        setAccountOpen(false);
                                                        setMobileOpen(false);
                                                    }}
                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"
                                                    >
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition group-hover:bg-yellow-100">
                                                        <svg
                                                        className="h-5 w-5"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="1.8"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        >
                                                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                                                        </svg>
                                                    </div>

                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold text-gray-800">
                                                        Wishlist
                                                        </p>
                                                        <p className="text-xs text-gray-400">
                                                        View your favourite venues
                                                        </p>
                                                    </div>

                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">
                                                        →
                                                    </span>
                                                </Link>





                                                {/* My Bookings */}

                                                <Link

                                                    to="/my-bookings"

                                                    onClick={() =>

                                                        setAccountOpen(false)

                                                    }

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition group-hover:bg-yellow-100">

                                                        <NavbarIcon name="calendar" className="h-5 w-5" />

                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            My Bookings

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            Track your reservations

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>





                                                {/* Change Password */}

                                                <Link

                                                    to="/change-password"

                                                    onClick={() =>

                                                        setAccountOpen(false)

                                                    }

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition group-hover:bg-yellow-100">

                                                        <NavbarIcon name="lock" className="h-5 w-5" />

                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            Security

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            Change your password

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>





                                                {/* Owner */}

                                                {isOwner && (

                                                    <Link

                                                        to="/owner/dashboard"

                                                        onClick={() =>

                                                            setAccountOpen(false)

                                                        }

                                                        className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                    >



                                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition group-hover:bg-yellow-100">

                                                            <NavbarIcon name="building" className="h-5 w-5" />

                                                        </div>



                                                        <div className="flex-1">



                                                            <p className="text-sm font-semibold text-gray-800">

                                                                Owner Dashboard

                                                            </p>



                                                            <p className="text-xs text-gray-400">

                                                                Manage your venues

                                                            </p>



                                                        </div>



                                                        <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                            <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                        </span>



                                                    </Link>

                                                )}



                                            {/* Admin Dashboard */}

                                                {isAdmin && (

                                                    <Link

                                                        to="/admin/dashboard"

                                                        onClick={() => setAccountOpen(false)}

                                                        className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                    >

                                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-gray-800">

                                                            <NavbarIcon name="shield" className="h-5 w-5" />

                                                        </div>



                                                        <div className="flex-1">

                                                            <p className="text-sm font-semibold text-gray-800">

                                                                Admin Dashboard

                                                            </p>



                                                            <p className="text-xs text-gray-400">

                                                                Manage BookMyVenue

                                                            </p>

                                                        </div>



                                                        <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                            <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                        </span>

                                                    </Link>

                                                )}



                                            </div>





                                            {/* Logout */}

                                            <div className="border-t border-gray-100 p-2">



                                                <button

                                                    onClick={handleLogout}

                                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-red-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">

                                                        <NavbarIcon name="logout" className="h-5 w-5" />

                                                    </div>



                                                    <div>



                                                        <p className="text-sm font-semibold text-red-600">

                                                            Logout

                                                        </p>



                                                        <p className="text-xs text-red-300">

                                                            Sign out of your account

                                                        </p>



                                                    </div>



                                                </button>





                                            </div>



                                        </div>



                                    )}



                                </div>



                            ) : (



                                <>

                                    <Link

                                        to="/login"

                                        className="rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"

                                    >

                                        Login

                                    </Link>



                                    <Link

                                        to="/register"

                                        className="rounded-xl bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-yellow-400 hover:text-gray-950 hover:shadow-lg"

                                    >

                                        Get Started

                                    </Link>

                                </>



                            )}



                        </div>





                        {/* ================================================= */}

                        {/* MOBILE MENU BUTTON */}

                        {/* ================================================= */}



                        <button

                            onClick={() => setMobileOpen(!mobileOpen)}

                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 lg:hidden"

                        >

                            {mobileOpen ? (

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

                                        d="M6 18L18 6M6 6l12 12"

                                    />

                                </svg>

                            ) : (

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

                                        d="M4 6h16M4 12h16M4 18h16"

                                    />

                                </svg>

                            )}

                        </button>



                        </div>







                        {/* ================================================= */}

                        {/* MOBILE NAVIGATION */}

                        {/* ================================================= */}



                        {mobileOpen && (

                            <div className="border-t border-gray-100 py-4 lg:hidden">



                                <div className="space-y-4">



                                    {/* ========================================= */}

                                    {/* ACCOUNT CARD */}

                                    {/* ========================================= */}



                                    {token ? (

                                        <div className="relative overflow-hidden rounded-2xl bg-gray-950 p-4 shadow-lg">



                                            {/* Decorative circle */}

                                            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-yellow-400/10" />



                                            <div className="relative flex items-center justify-between">



                                                <div className="flex min-w-0 items-center gap-3">



                                                    {/* Avatar */}

                                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-lg font-extrabold text-gray-950 shadow-md">

                                                        U

                                                    </div>



                                                    {/* User */}

                                                    <div className="min-w-0">



                                                        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">

                                                            Welcome back

                                                        </p>



                                                        <p className="mt-1 truncate text-sm font-bold text-white">

                                                            {user?.username || "User"}

                                                        </p>



                                                    </div>



                                                </div>



                                                {/* Status */}

                                                <div className="flex items-center gap-1.5 rounded-full border border-green-400/20 bg-green-400/10 px-2.5 py-1.5">

                                                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

                                                    <span className="text-[10px] font-semibold text-green-400">

                                                        Online

                                                    </span>

                                                </div>



                                            </div>

                                        </div>

                                    ) : (

                                        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">



                                            <p className="text-sm font-semibold text-gray-900">

                                                Welcome to BookMyVenue

                                            </p>



                                            <p className="mt-1 text-xs leading-5 text-gray-500">

                                                Sign in to manage your bookings and profile.

                                            </p>



                                            <div className="mt-4 grid grid-cols-2 gap-2">



                                                <Link

                                                    to="/login"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-yellow-300 hover:bg-yellow-50"

                                                >

                                                    Login

                                                </Link>



                                                <Link

                                                    to="/register"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="flex items-center justify-center rounded-xl bg-gray-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-yellow-400 hover:text-gray-950"

                                                >

                                                    Register

                                                </Link>



                                            </div>

                                        </div>

                                    )}





                                    {/* ========================================= */}

                                    {/* MAIN NAVIGATION */}

                                    {/* ========================================= */}



                                    <div>



                                        <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">

                                            Navigation

                                        </p>



                                        <div className="space-y-1">



                                            {/* Home */}

                                            <Link

                                                to="/"

                                                onClick={() => setMobileOpen(false)}

                                                className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                            >



                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100 group-hover:text-gray-900">



                                                    <svg

                                                        className="h-5 w-5"

                                                        fill="none"

                                                        viewBox="0 0 24 24"

                                                        stroke="currentColor"

                                                    >

                                                        <path

                                                            strokeLinecap="round"

                                                            strokeLinejoin="round"

                                                            strokeWidth="1.8"

                                                            d="M3 10.5L12 3l9 7.5M5 9v10.5h14V9M9 19.5v-6h6v6"

                                                        />

                                                    </svg>



                                                </div>



                                                <div className="flex-1">

                                                    <p className="text-sm font-semibold text-gray-800">

                                                        Home

                                                    </p>

                                                    <p className="text-xs text-gray-400">

                                                        Explore BookMyVenue

                                                    </p>

                                                </div>



                                                <svg

                                                    className="h-4 w-4 text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500"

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





                                            {/* Venues */}

                                            <Link

                                                to="/venues"

                                                onClick={() => setMobileOpen(false)}

                                                className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                            >



                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100 group-hover:text-gray-900">



                                                    <svg

                                                        className="h-5 w-5"

                                                        fill="none"

                                                        viewBox="0 0 24 24"

                                                        stroke="currentColor"

                                                    >

                                                        <path

                                                            strokeLinecap="round"

                                                            strokeLinejoin="round"

                                                            strokeWidth="1.8"

                                                            d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-7h6v7M9 9h.01M15 9h.01"

                                                        />

                                                    </svg>



                                                </div>



                                                <div className="flex-1">

                                                    <p className="text-sm font-semibold text-gray-800">

                                                        Venues

                                                    </p>

                                                    <p className="text-xs text-gray-400">

                                                        Find your perfect venue

                                                    </p>

                                                </div>



                                                <svg

                                                    className="h-4 w-4 text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500"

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





                                            {/* Become Owner */}

                                            {!isOwner && !isAdmin && (

                                                <Link

                                                    to="/owner/become-owner"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="group mt-2 flex items-center gap-3 rounded-xl border border-yellow-200 bg-yellow-50 px-3 py-3 transition hover:border-yellow-300 hover:bg-yellow-100"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">



                                                        <svg

                                                            className="h-5 w-5"

                                                            fill="none"

                                                            viewBox="0 0 24 24"

                                                            stroke="currentColor"

                                                        >

                                                            <path

                                                                strokeLinecap="round"

                                                                strokeLinejoin="round"

                                                                strokeWidth="1.8"

                                                                d="M12 4v16M4 12h16"

                                                            />

                                                        </svg>



                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-bold text-gray-900">

                                                            Become an Owner

                                                        </p>



                                                        <p className="text-xs text-gray-500">

                                                            List your venue on BookMyVenue

                                                        </p>



                                                    </div>



                                                    <svg

                                                        className="h-4 w-4 text-yellow-600 transition group-hover:translate-x-1"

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

                                            )}



                                        </div>

                                    </div>





                                    {/* ========================================= */}

                                    {/* ACCOUNT */}

                                    {/* ========================================= */}



                                    {token && (

                                        <div>



                                            <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">

                                                My Account

                                            </p>



                                            <div className="space-y-1">



                                                {/* Profile */}

                                                <Link

                                                    to="/profile"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100">



                                                        <NavbarIcon name="user" className="h-5 w-5" />



                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            Profile

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            Manage your personal information

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>





                                                {/* My Bookings */}

                                                <Link

                                                    to="/my-bookings"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100">



                                                        <NavbarIcon name="calendar" className="h-5 w-5" />



                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            My Bookings

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            View and track your bookings

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>





                                                {/* Change Password */}

                                                <Link

                                                    to="/change-password"

                                                    onClick={() => setMobileOpen(false)}

                                                    className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                >



                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100">



                                                        <NavbarIcon name="lock" className="h-5 w-5" />



                                                    </div>



                                                    <div className="flex-1">



                                                        <p className="text-sm font-semibold text-gray-800">

                                                            Security

                                                        </p>



                                                        <p className="text-xs text-gray-400">

                                                            Change your password

                                                        </p>



                                                    </div>



                                                    <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                        <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                    </span>



                                                </Link>





                                                {/* Owner Dashboard */}

                                                {isOwner && (

                                                    <Link

                                                        to="/owner/dashboard"

                                                        onClick={() => setMobileOpen(false)}

                                                        className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-yellow-50"

                                                    >



                                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-yellow-100">



                                                            <NavbarIcon name="building" className="h-5 w-5" />



                                                        </div>



                                                        <div className="flex-1">



                                                            <p className="text-sm font-semibold text-gray-800">

                                                                Owner Dashboard

                                                            </p>



                                                            <p className="text-xs text-gray-400">

                                                                Manage your venues and bookings

                                                            </p>



                                                        </div>



                                                        <span className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-yellow-500">

                                                            <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                        </span>



                                                    </Link>

                                                )}



                                                {/* Admin Dashboard */}

                                                {isAdmin && (

                                                    <Link

                                                        to="/admin/dashboard"

                                                        onClick={() => setMobileOpen(false)}

                                                        className="group flex items-center gap-3 rounded-xl border border-yellow-200 bg-yellow-50 px-3 py-3 transition hover:bg-yellow-100"

                                                    >

                                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-gray-950">

                                                            <NavbarIcon name="shield" className="h-5 w-5" />

                                                        </div>



                                                        <div className="flex-1">

                                                            <p className="text-sm font-bold text-gray-900">

                                                                Admin Dashboard

                                                            </p>



                                                            <p className="text-xs text-gray-500">

                                                                Manage BookMyVenue

                                                            </p>

                                                        </div>



                                                        <span className="text-yellow-600">

                                                            <NavbarIcon name="arrowRight" className="h-4 w-4" />

                                                        </span>

                                                    </Link>

                                                )}



                                            </div>

                                        </div>

                                    )}





                                    {/* ========================================= */}

                                    {/* LOGOUT */}

                                    {/* ========================================= */}



                                    {token && (

                                        <div className="border-t border-gray-100 pt-4">



                                            <button

                                                onClick={handleLogout}

                                                className="group flex w-full items-center gap-3 rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-left transition hover:border-red-200 hover:bg-red-100"

                                            >



                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-500 shadow-sm">



                                                    <NavbarIcon name="logout" className="h-5 w-5" />



                                                </div>



                                                <div className="flex-1">



                                                    <p className="text-sm font-semibold text-red-600">

                                                        Logout

                                                    </p>



                                                    <p className="text-xs text-red-400">

                                                        Sign out of BookMyVenue

                                                    </p>



                                                </div>



                                            </button>



                                        </div>

                                    )}



                                </div>

                            </div>

                        )}



                </div>



            </nav>



        </header>

    );

}



export default Navbar;
