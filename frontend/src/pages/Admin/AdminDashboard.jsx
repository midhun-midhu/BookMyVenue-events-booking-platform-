import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [refundedAmount, setRefundedAmount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {

            // Dashboard data
            const dashboardResponse = await api.get(
                "owner/admin/dashboard/"
            );

            setDashboard(dashboardResponse.data);


            // Analytics data
            const analyticsResponse = await api.get(
                "owner/admin/analytics/"
            );

            setRefundedAmount(
                analyticsResponse.data?.summary?.refunded_amount || 0
            );

        } catch (error) {

            console.error(
                "Dashboard error:",
                error.response?.data || error
            );

        } finally {

            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (!dashboard) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500">
                    Failed to load dashboard.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Dashboard Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-500">
                        Administration
                    </p>

                    <h1 className="text-2xl font-black tracking-tight text-gray-950 sm:text-3xl">
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage BookMyVenue from here.
                    </p>
                </div>

                <Link
                    to="/"
                    className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-800 shadow-sm transition hover:border-yellow-400 hover:bg-yellow-50"
                >
                    <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 10.5L12 3l9 7.5M5 9v10h14V9M9 19v-6h6v6"
                        />
                    </svg>

                    View Homepage

                    <span className="text-gray-400">↗</span>
                </Link>

            </div>


            {/* Main Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                {/* Users */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Users
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {dashboard.total_users}
                    </h2>

                </div>


                {/* Owners */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Owners
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {dashboard.total_owners}
                    </h2>

                </div>


                {/* Venues */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Venues
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {dashboard.total_venues}
                    </h2>

                </div>


                {/* Pending Approvals */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Pending Approvals
                    </p>

                    <h2 className="text-4xl font-bold mt-3">
                        {dashboard.pending_approvals}
                    </h2>

                </div>

            </div>


            {/* Booking Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Total Bookings */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Bookings
                    </p>

                    <h2 className="text-3xl font-bold mt-3">
                        {dashboard.total_bookings}
                    </h2>

                </div>


                {/* Pending */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Pending Bookings
                    </p>

                    <h2 className="text-3xl font-bold mt-3 text-yellow-600">
                        {dashboard.pending_bookings}
                    </h2>

                </div>


                {/* Accepted */}

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Accepted Bookings
                    </p>

                    <h2 className="text-3xl font-bold mt-3 text-green-600">
                        {dashboard.accepted_bookings}
                    </h2>

                </div>

            </div>


        
           {/* Payment Statistics */}

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

    {/* Successful Payments */}

    <div className="bg-white rounded-xl shadow p-6">

        <p className="text-gray-500">
            Successful Payments
        </p>

        <h2 className="text-3xl font-bold mt-3 text-blue-600">
            ₹
            {Number(
                dashboard.successful_payments || 0
            ).toLocaleString("en-IN")}
        </h2>

        <p className="text-sm text-gray-400 mt-2">
            All successful Stripe payments
        </p>

    </div>


    {/* Confirmed Revenue */}

    <div className="bg-white rounded-xl shadow p-6">

        <p className="text-gray-500">
            Confirmed Revenue
        </p>

        <h2 className="text-3xl font-bold mt-3 text-green-600">
            ₹
            {Number(
                dashboard.confirmed_revenue || 0
            ).toLocaleString("en-IN")}
        </h2>

        <p className="text-sm text-gray-400 mt-2">
            Accepted bookings only
        </p>

    </div>


    {/* Pending Payment Value */}

    <div className="bg-white rounded-xl shadow p-6">

        <p className="text-gray-500">
            Pending Payment Value
        </p>

        <h2 className="text-3xl font-bold mt-3 text-yellow-600">
            ₹
            {Number(
                dashboard.pending_payment_value || 0
            ).toLocaleString("en-IN")}
        </h2>

        <p className="text-sm text-gray-400 mt-2">
            Paid but booking is pending
        </p>

    </div>




        {/* Refunded Amount */}

        <div className="bg-white rounded-xl shadow p-6">

            <p className="text-gray-500">
                Refunded Amount
            </p>

            <h2 className="text-3xl font-bold mt-3 text-red-600">
                ₹
                {Number(
                    refundedAmount || 0
                ).toLocaleString("en-IN")}
            </h2>

            <p className="text-sm text-gray-400 mt-2">
                Amount refunded to customers
            </p>

        </div>

</div>

            {/* Booking Overview */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold mb-6">
                    Booking Overview
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div>

                        <p className="text-gray-500">
                            Accepted
                        </p>

                        <p className="text-2xl font-bold text-green-600 mt-2">
                            {dashboard.accepted_bookings}
                        </p>

                    </div>


                    <div>

                        <p className="text-gray-500">
                            Rejected
                        </p>

                        <p className="text-2xl font-bold text-red-600 mt-2">
                            {dashboard.rejected_bookings}
                        </p>

                    </div>


                    <div>

                        <p className="text-gray-500">
                            Cancelled
                        </p>

                        <p className="text-2xl font-bold text-gray-600 mt-2">
                            {dashboard.cancelled_bookings}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;