import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function OwnerDashboard() {

    const [owner, setOwner] = useState(null);
    const [venues, setVenues] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

useEffect(() => {

    const fetchDashboardData = async () => {

        const token = localStorage.getItem("access");

        if (!token) {
            console.log("No access token found");
            setLoading(false);
            return;
        }

        try {

            // Owner profile
            try {

                const response = await axios.get(
                    "http://127.0.0.1:8000/api/owner/profile/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log("OWNER:", response.data);

                setOwner(response.data);

            } catch (error) {

                console.log(
                    "OWNER ERROR:",
                    error.response?.data
                );

            }


            // Owner venues
            try {

                const response = await axios.get(
                    "http://127.0.0.1:8000/api/venues/owner/my-venues/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log("VENUES:", response.data);

                setVenues(response.data);

            } catch (error) {

                console.log(
                    "VENUES ERROR:",
                    error.response?.data
                );

            }


            // Owner bookings
            try {

                const response = await axios.get(
                    "http://127.0.0.1:8000/api/bookings/owner/bookings/",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log("BOOKINGS:", response.data);

                setBookings(response.data);

            } catch (error) {

                console.log(
                    "BOOKINGS ERROR:",
                    error.response?.data
                );

            }

        } finally {

            setLoading(false);

        }

    };

    fetchDashboardData();

}, []);


    if (loading) {

        return (
            <div className="flex justify-center items-center min-h-64">

                <p className="text-gray-500">
                    Loading dashboard...
                </p>

            </div>
        );

    }


    const recentBookings = bookings.slice(0, 5);


    return (

        <div className="space-y-8">

            {/* Welcome */}

            <div>

                <h1 className="text-3xl font-bold">

                    {" "}

                    {owner?.first_name || owner?.username}

                    👋

                </h1>

                <p className="text-gray-600 mt-2">

                    Manage your venues and bookings from your dashboard.

                </p>


            </div>


            {/* Statistics */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Total Venues */}

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-gray-500 text-sm">

                        Total Venues

                    </h2>

                    <p className="text-4xl font-bold mt-3">

                        {venues.length}

                    </p>

                </div>


                {/* Total Bookings */}

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-gray-500 text-sm">

                        Total Bookings

                    </h2>

                    <p className="text-4xl font-bold mt-3">

                        {bookings.length}

                    </p>

                </div>

            </div>


            {/* Quick Actions */}

            <div>

                <h2 className="text-2xl font-semibold mb-4">

                    Quick Actions

                </h2>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Add Venue */}

                    <Link
                        to="/owner/add-venue"
                        className="bg-blue-600 text-white rounded-xl p-6 hover:bg-blue-700 transition"
                    >

                        <h3 className="text-xl font-bold">

                            ➕ Add Venue

                        </h3>

                        <p className="mt-2 text-sm">

                            Add a new venue to your listing.

                        </p>

                    </Link>


                    {/* My Venues */}

                    <Link
                        to="/owner/my-venues"
                        className="bg-green-600 text-white rounded-xl p-6 hover:bg-green-700 transition"
                    >

                        <h3 className="text-xl font-bold">

                            🏛 My Venues

                        </h3>

                        <p className="mt-2 text-sm">

                            View and manage your venues.

                        </p>

                    </Link>


                    {/* Bookings */}

                    <Link
                        to="/owner/bookings"
                        className="bg-orange-500 text-white rounded-xl p-6 hover:bg-orange-600 transition"
                    >

                        <h3 className="text-xl font-bold">

                            📅 Bookings

                        </h3>

                        <p className="mt-2 text-sm">

                            View customer bookings.

                        </p>

                    </Link>

                </div>

            </div>


            {/* Recent Bookings */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b">

                    <h2 className="text-2xl font-semibold">

                        Recent Bookings

                    </h2>

                </div>


                {recentBookings.length === 0 ? (

                    <div className="p-8 text-center">

                        <p className="text-gray-500">

                            No bookings yet.

                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-gray-100">

                                <tr>

                                    <th className="text-left p-4">
                                        Customer
                                    </th>

                                    <th className="text-left p-4">
                                        Venue
                                    </th>

                                    <th className="text-left p-4">
                                        Date
                                    </th>

                                    <th className="text-left p-4">
                                        Status
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {recentBookings.map((booking) => (

                                    <tr
                                        key={booking.id}
                                        className="border-b hover:bg-gray-50"
                                    >

                                        <td className="p-4">

                                            {booking.customer_name}

                                        </td>

                                        <td className="p-4">

                                            {booking.venue_name}

                                        </td>

                                        <td className="p-4">

                                            {booking.booking_date}

                                        </td>

                                        <td className="p-4">

                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    booking.status === "ACCEPTED"
                                                        ? "bg-green-100 text-green-700"
                                                        : booking.status === "PENDING"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                            >

                                                {booking.status}

                                            </span>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );

}

export default OwnerDashboard;