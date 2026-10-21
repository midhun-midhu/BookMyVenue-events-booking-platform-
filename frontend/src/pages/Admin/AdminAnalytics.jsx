import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line,
} from "recharts";

import { useEffect, useState } from "react";
import api from "../../services/api";


function AdminAnalytics() {

    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);


    const fetchAnalytics = async () => {

        try {

            const response = await api.get(
                "owner/admin/analytics/"
            );

            setAnalytics(response.data);

        } catch (error) {

            console.error(
                "Analytics error:",
                error.response?.data || error
            );

        } finally {

            setLoading(false);
        }
    };


    if (loading) {

        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">

                    <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>

                    <p className="text-gray-500">
                        Loading analytics...
                    </p>

                </div>
            </div>
        );
    }


    if (!analytics) {

        return (
            <div className="min-h-[70vh] flex items-center justify-center">

                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-6 py-4">
                    Failed to load analytics.
                </div>

            </div>
        );
    }


    const summary = analytics.summary;


    const bookingColors = [
        "#F59E0B",
        "#10B981",
        "#EF4444",
        "#6B7280",
    ];


    const venueColors = [
        "#10B981",
        "#F59E0B",
        "#EF4444",
    ];


    return (

        <div className="space-y-8 pb-10">


            {/* ========================= */}
            {/* HEADER */}
            {/* ========================= */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Analytics
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Monitor BookMyVenue performance and activity.
                    </p>

                </div>

                <button
                    onClick={fetchAnalytics}
                    className="bg-gray-900 hover:bg-black text-white px-5 py-3 rounded-xl font-medium transition"
                >
                    ↻ Refresh
                </button>

            </div>


            {/* ========================= */}
            {/* MAIN STAT CARDS */}
            {/* ========================= */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">


                {/* USERS */}

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 shadow-lg">

                    <div className="absolute right-4 top-4 text-4xl opacity-20">
                        👥
                    </div>

                    <p className="text-blue-100 text-sm font-medium">
                        Total Users
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {summary.total_users}
                    </h2>

                    <p className="text-blue-100 text-sm mt-3">
                        Registered customers
                    </p>

                </div>


                {/* OWNERS */}

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 shadow-lg">

                    <div className="absolute right-4 top-4 text-4xl opacity-20">
                        🏢
                    </div>

                    <p className="text-purple-100 text-sm font-medium">
                        Total Owners
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {summary.total_owners}
                    </h2>

                    <p className="text-purple-100 text-sm mt-3">
                        Registered venue owners
                    </p>

                </div>


                {/* VENUES */}

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white p-6 shadow-lg">

                    <div className="absolute right-4 top-4 text-4xl opacity-20">
                        🏛
                    </div>

                    <p className="text-emerald-100 text-sm font-medium">
                        Total Venues
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {summary.total_venues}
                    </h2>

                    <p className="text-emerald-100 text-sm mt-3">
                        Venues on platform
                    </p>

                </div>


                {/* BOOKINGS */}

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 text-white p-6 shadow-lg">

                    <div className="absolute right-4 top-4 text-4xl opacity-20">
                        📅
                    </div>

                    <p className="text-orange-100 text-sm font-medium">
                        Total Bookings
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {summary.total_bookings}
                    </h2>

                    <p className="text-orange-100 text-sm mt-3">
                        All booking requests
                    </p>

                </div>

            </div>


            {/* ========================= */}
            {/* FINANCIAL CARDS */}
            {/* ========================= */}

            <div>

                <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Financial Overview
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">


                    {/* SUCCESSFUL PAYMENTS */}

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm">
                                    Successful Payments
                                </p>

                                <h3 className="text-2xl font-bold text-gray-900 mt-2">
                                    ₹
                                    {Number(
                                        summary.successful_payments || 0
                                    ).toLocaleString("en-IN")}
                                </h3>

                            </div>

                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-xl">
                                💳
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            All successful Stripe payments
                        </p>

                    </div>


                    {/* CONFIRMED REVENUE */}

                    <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm">
                                    Confirmed Revenue
                                </p>

                                <h3 className="text-2xl font-bold text-green-600 mt-2">
                                    ₹
                                    {Number(
                                        summary.confirmed_revenue || 0
                                    ).toLocaleString("en-IN")}
                                </h3>

                            </div>

                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-xl">
                                💰
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            Revenue from accepted bookings
                        </p>

                    </div>


                    {/* PENDING VALUE */}

                    <div className="bg-white rounded-2xl shadow-sm border border-yellow-100 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm">
                                    Pending Payment Value
                                </p>

                                <h3 className="text-2xl font-bold text-yellow-600 mt-2">
                                    ₹
                                    {Number(
                                        summary.pending_payment_value || 0
                                    ).toLocaleString("en-IN")}
                                </h3>

                            </div>

                            <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-xl">
                                ⏳
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            Paid but booking is pending
                        </p>

                    </div>


                    {/* REFUNDS */}

                    <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm">
                                    Refunded Amount
                                </p>

                                <h3 className="text-2xl font-bold text-red-600 mt-2">
                                    ₹
                                    {Number(
                                        summary.refunded_amount || 0
                                    ).toLocaleString("en-IN")}
                                </h3>

                            </div>

                            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-xl">
                                ↩️
                            </div>

                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            Payments returned to customers
                        </p>

                    </div>

                </div>

            </div>


            {/* ========================= */}
            {/* BOOKING + VENUE CHARTS */}
            {/* ========================= */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">


                {/* BOOKING STATUS */}

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                    <div className="flex items-center justify-between mb-6">

                        <div>

                            <h2 className="text-xl font-bold text-gray-800">
                                Booking Status
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Current booking distribution
                            </p>

                        </div>

                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                            📊
                        </div>

                    </div>


                    <div className="h-80">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <PieChart>

                                <Pie
                                    data={analytics.booking_status}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={105}
                                    paddingAngle={4}
                                    label
                                >

                                    {analytics.booking_status.map(
                                        (entry, index) => (
                                            <Cell
                                                key={`booking-${index}`}
                                                fill={
                                                    bookingColors[index]
                                                }
                                            />
                                        )
                                    )}

                                </Pie>

                                <Tooltip />

                                <Legend />

                            </PieChart>

                        </ResponsiveContainer>

                    </div>

                </div>


                {/* VENUE STATUS */}

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                    <div className="flex items-center justify-between mb-6">

                        <div>

                            <h2 className="text-xl font-bold text-gray-800">
                                Venue Status
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Venue approval overview
                            </p>

                        </div>

                        <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                            🏛
                        </div>

                    </div>


                    <div className="h-80">

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <BarChart
                                data={analytics.venue_status}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 0,
                                    bottom: 10,
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="name"
                                />

                                <YAxis
                                    allowDecimals={false}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="value"
                                    radius={[8, 8, 0, 0]}
                                >

                                    {analytics.venue_status.map(
                                        (entry, index) => (
                                            <Cell
                                                key={`venue-${index}`}
                                                fill={
                                                    venueColors[index]
                                                }
                                            />
                                        )
                                    )}

                                </Bar>

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>

            </div>


            {/* ========================= */}
            {/* MONTHLY BOOKINGS */}
            {/* ========================= */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <div className="mb-6">

                    <h2 className="text-xl font-bold text-gray-800">
                        Monthly Bookings
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Booking activity over time
                    </p>

                </div>


                <div className="h-96">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <LineChart
                            data={analytics.monthly_bookings}
                            margin={{
                                top: 10,
                                right: 20,
                                left: 0,
                                bottom: 10,
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="month"
                            />

                            <YAxis
                                allowDecimals={false}
                            />

                            <Tooltip />

                            <Legend />

                            <Line
                                type="monotone"
                                dataKey="total"
                                name="Bookings"
                                stroke="#3B82F6"
                                strokeWidth={4}
                                dot={{
                                    r: 5,
                                    fill: "#3B82F6",
                                }}
                                activeDot={{
                                    r: 7,
                                }}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            </div>


            {/* ========================= */}
            {/* MONTHLY REVENUE */}
            {/* ========================= */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

                <div className="mb-6">

                    <h2 className="text-xl font-bold text-gray-800">
                        Monthly Confirmed Revenue
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Revenue from accepted bookings
                    </p>

                </div>


                <div className="h-96">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <BarChart
                            data={analytics.monthly_revenue}
                            margin={{
                                top: 10,
                                right: 20,
                                left: 0,
                                bottom: 10,
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="month"
                            />

                            <YAxis />

                            <Tooltip
                                formatter={(value) =>
                                    `₹${Number(
                                        value
                                    ).toLocaleString(
                                        "en-IN"
                                    )}`
                                }
                            />

                            <Legend />

                            <Bar
                                dataKey="total"
                                name="Revenue"
                                fill="#10B981"
                                radius={[8, 8, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>


            {/* ========================= */}
            {/* TOP VENUES */}
            {/* ========================= */}

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                <div className="p-6 border-b border-gray-100">

                    <div className="flex items-center justify-between">

                        <div>

                            <h2 className="text-xl font-bold text-gray-800">
                                Top Venues
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Venues with the most accepted bookings
                            </p>

                        </div>

                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                            🏆
                        </div>

                    </div>

                </div>


                {analytics.top_venues.length === 0 ? (

                    <div className="p-10 text-center">

                        <p className="text-gray-500">
                            No accepted bookings yet.
                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-gray-50">

                                <tr>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Rank
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Venue
                                    </th>

                                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                                        Accepted Bookings
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {analytics.top_venues.map(
                                    (venue, index) => (

                                        <tr
                                            key={`${venue.venue_name}-${index}`}
                                            className="border-t border-gray-100 hover:bg-gray-50 transition"
                                        >

                                            <td className="px-6 py-4">

                                                <span
                                                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-bold ${
                                                        index === 0
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : index === 1
                                                            ? "bg-gray-200 text-gray-700"
                                                            : index === 2
                                                            ? "bg-orange-100 text-orange-700"
                                                            : "bg-blue-50 text-blue-600"
                                                    }`}
                                                >
                                                    {index + 1}
                                                </span>

                                            </td>


                                            <td className="px-6 py-4 font-semibold text-gray-800">
                                                {venue.venue_name}
                                            </td>


                                            <td className="px-6 py-4">

                                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                                                    {venue.total_bookings}
                                                </span>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>


            {/* ========================= */}
            {/* QUICK SUMMARY */}
            {/* ========================= */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">

                    <p className="text-blue-600 font-medium">
                        Approved Venues
                    </p>

                    <h3 className="text-3xl font-bold text-blue-900 mt-2">
                        {analytics.venues.approved}
                    </h3>

                </div>


                <div className="bg-yellow-50 border border-yellow-100 rounded-2xl p-6">

                    <p className="text-yellow-700 font-medium">
                        Pending Bookings
                    </p>

                    <h3 className="text-3xl font-bold text-yellow-900 mt-2">
                        {analytics.bookings.pending}
                    </h3>

                </div>


                <div className="bg-green-50 border border-green-100 rounded-2xl p-6">

                    <p className="text-green-700 font-medium">
                        Accepted Bookings
                    </p>

                    <h3 className="text-3xl font-bold text-green-900 mt-2">
                        {analytics.bookings.accepted}
                    </h3>

                </div>

            </div>


        </div>
    );
}

export default AdminAnalytics;