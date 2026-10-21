import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import { Link } from "react-router-dom";
import api from "../services/api";

function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get("auth/profile/");
            setUser(response.data);
        } catch (error) {
            console.error(
                "Profile error:",
                error.response?.data || error
            );

            setError(
                error.response?.data?.detail ||
                "Failed to load profile."
            );
        } finally {
            setLoading(false);
        }
    };

    // ===============================
    // Loading
    // ===============================
    if (loading) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                    <div className="text-center">

                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-yellow-100 border-t-yellow-500"></div>

                        <p className="mt-4 text-sm font-medium text-gray-500">
                            Loading profile...
                        </p>

                    </div>
                </main>

                <Footer />
            </>
        );
    }

    // ===============================
    // Error
    // ===============================
    if (error) {
        return (
            <>
                <Navbar />

                <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

                    <div className="w-full max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                            !
                        </div>

                        <h2 className="mt-5 text-xl font-bold text-gray-950">
                            Unable to load profile
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {error}
                        </p>

                    </div>

                </main>

                <Footer />
            </>
        );
    }

    if (!user) {
        return null;
    }

    const fullName =
        `${user.first_name || ""} ${user.last_name || ""}`.trim();

    const initials =
        `${user.first_name?.[0] || ""}${user.last_name?.[0] || ""}`
            .toUpperCase() ||
        user.username?.[0]?.toUpperCase() ||
        "U";

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">

                {/* ========================================= */}
                {/* PAGE HEADER */}
                {/* ========================================= */}

                <section className="border-b border-gray-200 bg-white">

                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                            Account
                        </p>

                        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
                            My Profile
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                            Manage your personal information and account
                            settings.
                        </p>

                    </div>

                </section>


                {/* ========================================= */}
                {/* PROFILE CONTENT */}
                {/* ========================================= */}

                <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

                    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                        {/* ================================= */}
                        {/* PROFILE HERO */}
                        {/* ================================= */}

                        <div className="relative overflow-hidden bg-gray-950 px-6 py-10 sm:px-10">

                            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-yellow-400/10 blur-3xl"></div>

                            <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-yellow-400/10 blur-3xl"></div>

                            <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">

                                {/* Avatar */}

                                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-yellow-400 text-4xl font-extrabold text-gray-950 shadow-xl">
                                    {initials}
                                </div>


                                {/* User information */}

                                <div className="min-w-0">

                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
                                        BookMyVenue Member
                                    </p>

                                    <h2 className="mt-2 truncate text-2xl font-extrabold text-white sm:text-3xl">
                                        {fullName || user.username}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-400">
                                        @{user.username}
                                    </p>

                                    <p className="mt-1 break-all text-sm text-gray-400">
                                        {user.email || "No email added"}
                                    </p>

                                </div>


                                {/* Status */}

                                <div className="sm:ml-auto">

                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${
                                            user.is_active
                                                ? "border-green-400/20 bg-green-400/10 text-green-400"
                                                : "border-red-400/20 bg-red-400/10 text-red-400"
                                        }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${
                                                user.is_active
                                                    ? "bg-green-400"
                                                    : "bg-red-400"
                                            }`}
                                        ></span>

                                        {user.is_active
                                            ? "Active"
                                            : "Inactive"}
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* ================================= */}
                        {/* PROFILE DETAILS */}
                        {/* ================================= */}

                        <div className="p-6 sm:p-10">

                            <div className="mb-8">

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                                    Personal Information
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-gray-950">
                                    Account Details
                                </h3>

                            </div>


                            <div className="grid gap-5 md:grid-cols-2">

                                {/* Username */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Username
                                    </p>

                                    <p className="mt-2 break-all text-base font-bold text-gray-900">
                                        {user.username || "Not Available"}
                                    </p>

                                </div>


                                {/* Email */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Email
                                    </p>

                                    <p className="mt-2 break-all text-base font-bold text-gray-900">
                                        {user.email || "Not Added"}
                                    </p>

                                </div>


                                {/* First Name */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        First Name
                                    </p>

                                    <p className="mt-2 text-base font-bold text-gray-900">
                                        {user.first_name || "Not Added"}
                                    </p>

                                </div>


                                {/* Last Name */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Last Name
                                    </p>

                                    <p className="mt-2 text-base font-bold text-gray-900">
                                        {user.last_name || "Not Added"}
                                    </p>

                                </div>


                                {/* Joined */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Joined On
                                    </p>

                                    <p className="mt-2 text-base font-bold text-gray-900">
                                        {user.date_joined
                                            ? new Date(
                                                  user.date_joined
                                              ).toLocaleDateString(
                                                  "en-IN",
                                                  {
                                                      day: "2-digit",
                                                      month: "long",
                                                      year: "numeric",
                                                  }
                                              )
                                            : "Not Available"}
                                    </p>

                                </div>


                                {/* Account Status */}

                                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">

                                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Account Status
                                    </p>

                                    <div className="mt-2">

                                        <span
                                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                                                user.is_active
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            <span
                                                className={`h-1.5 w-1.5 rounded-full ${
                                                    user.is_active
                                                        ? "bg-green-500"
                                                        : "bg-red-500"
                                                }`}
                                            ></span>

                                            {user.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* ================================= */}
                            {/* ACTIONS */}
                            {/* ================================= */}

                            <div className="mt-8 flex flex-col gap-3 border-t border-gray-100 pt-8 sm:flex-row">

                                <Link
                                    to="/edit-profile"
                                    className="flex flex-1 items-center justify-center rounded-xl bg-gray-950 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-yellow-400 hover:text-gray-950"
                                >
                                    Edit Profile
                                </Link>


                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default ProfilePage;