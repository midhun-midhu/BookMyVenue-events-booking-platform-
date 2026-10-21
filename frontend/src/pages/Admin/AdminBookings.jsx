import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function AdminBookings() {

    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {

            const response = await api.get(
                "bookings/admin/all/"
            );

            setBookings(response.data);

        } catch (error) {

            console.error(
                "Error fetching admin bookings:",
                error
            );

        } finally {

            setLoading(false);

        }
    };


    const filteredBookings = bookings.filter((booking) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            booking.customer_name
                ?.toLowerCase()
                .includes(searchText) ||

            booking.venue_name
                ?.toLowerCase()
                .includes(searchText) ||

            booking.owner_name
                ?.toLowerCase()
                .includes(searchText);

        const matchesStatus =
            statusFilter === "ALL" ||
            booking.status === statusFilter;

        return matchesSearch && matchesStatus;
    });


    const getStatusClass = (status) => {

        switch (status) {

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "ACCEPTED":
                return "bg-green-100 text-green-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-gray-200 text-gray-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };


    if (loading) {

        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-600">
                    Loading bookings...
                </p>
            </div>
        );
    }


    return (
        <div>

            {/* Header */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-gray-800">
                    Booking Management
                </h1>

                <p className="text-gray-500 mt-2">
                    View and manage all customer bookings
                </p>

            </div>


            {/* Search + Filter */}

            <div className="bg-white p-5 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search customer, venue or owner..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />


                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-3"
                >

                    <option value="ALL">
                        All Status
                    </option>

                    <option value="PENDING">
                        Pending
                    </option>

                    <option value="ACCEPTED">
                        Accepted
                    </option>

                    <option value="REJECTED">
                        Rejected
                    </option>

                    <option value="CANCELLED">
                        Cancelled
                    </option>

                </select>

            </div>


            {/* Booking Count */}

            <div className="mb-4 text-gray-600">

                Total Bookings:{" "}

                <span className="font-semibold">
                    {filteredBookings.length}
                </span>

            </div>


            {/* Table */}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                ID
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Customer
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Venue
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Owner
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Date
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Time Slot
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Guests
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Amount
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Status
                            </th>

                            <th className="text-left px-6 py-4 text-sm font-semibold">
                                Action
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {filteredBookings.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="10"
                                    className="text-center py-10 text-gray-500"
                                >
                                    No bookings found
                                </td>

                            </tr>

                        ) : (

                            filteredBookings.map((booking) => (

                                <tr
                                    key={booking.id}
                                    className="border-t hover:bg-gray-50"
                                >

                                    <td className="px-6 py-4">
                                        #{booking.id}
                                    </td>


                                    <td className="px-6 py-4 font-medium">
                                        {booking.customer_name || "-"}
                                    </td>


                                    <td className="px-6 py-4">
                                        {booking.venue_name || "-"}
                                    </td>


                                    <td className="px-6 py-4">
                                        {booking.owner_name || "-"}
                                    </td>


                                    <td className="px-6 py-4">
                                        {booking.booking_date || "-"}
                                    </td>


                                    <td className="px-6 py-4">
                                        {booking.time_slot_name || "-"}
                                    </td>


                                    <td className="px-6 py-4">
                                        {booking.guest_count || 0}
                                    </td>


                                    <td className="px-6 py-4 font-medium">
                                        ₹
                                        {Number(
                                            booking.total_amount || 0
                                        ).toLocaleString("en-IN")}
                                    </td>


                                    <td className="px-6 py-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusClass(
                                                booking.status
                                            )}`}
                                        >
                                            {booking.status}
                                        </span>

                                    </td>


                                    <td className="px-6 py-4">

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/admin/bookings/${booking.id}`
                                                )
                                            }
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                        >
                                            View
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default AdminBookings;