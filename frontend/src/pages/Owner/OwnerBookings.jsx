import { useEffect, useState } from "react";
import api from "../../services/api";

function OwnerBookings() {
    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [message, setMessage] = useState("");

    const fetchBookings = async () => {
        try {
            const response = await api.get(
                "bookings/owner/bookings/"
            );

            setBookings(response.data);

        } catch (error) {
            console.error(
                "Error fetching owner bookings:",
                error.response?.data || error
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleAccept = async (id) => {
        try {
            setActionLoading(id);
            setMessage("");

            await api.patch(
                `bookings/owner/bookings/${id}/accept/`
            );

            setMessage("Booking accepted successfully.");

            await fetchBookings();

        } catch (error) {
            console.error(
                "Accept booking error:",
                error.response?.data || error
            );

            setMessage(
                error.response?.data?.message ||
                "Failed to accept booking."
            );

        } finally {
            setActionLoading(null);
        }
    };

        const handleReject = async (id) => {

            const confirmReject = window.confirm(
                "Reject this booking? If the booking has a successful payment, the customer will be refunded."
            );

            if (!confirmReject) {
                return;
            }

            try {

                setActionLoading(id);
                setMessage("");

                const response = await api.patch(
                    `bookings/owner/bookings/${id}/reject/`
                );

                console.log(
                    "Reject response:",
                    response.data
                );

                if (
                    response.data.payment_status ===
                    "REFUNDED"
                ) {
                    setMessage(
                        "Booking rejected and payment refunded successfully."
                    );
                } else if (
                    response.data.payment_status ===
                    "REFUND_PENDING"
                ) {
                    setMessage(
                        "Booking rejected. Refund is being processed."
                    );
                } else {
                    setMessage(
                        "Booking rejected successfully."
                    );
                }

                await fetchBookings();

            } catch (error) {

                console.error(
                    "Reject booking error:",
                    error.response?.data || error
                );

                setMessage(
                    error.response?.data?.message ||
                    "Failed to reject booking."
                );

            } finally {

                setActionLoading(null);
            }
        };

    const filteredBookings = bookings.filter((booking) => {
        const searchText = search.toLowerCase();

        return (
            booking.customer_name
                ?.toLowerCase()
                .includes(searchText) ||

            booking.venue_name
                ?.toLowerCase()
                .includes(searchText)
        );
    });

    const getStatusClass = (status) => {
        switch (status) {
            case "ACCEPTED":
                return "bg-green-100 text-green-700";

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-gray-100 text-gray-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="space-y-8">

            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">
                    Bookings
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage all customer booking requests.
                </p>
            </div>

            {/* Success / Error Message */}
            {message && (
                <div className="bg-blue-50 text-blue-700 border border-blue-200 rounded-lg p-4">
                    {message}
                </div>
            )}

            {/* Search */}
            <div>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search customer or venue..."
                    className="w-full md:w-96 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-10">
                    <p className="text-gray-500">
                        Loading bookings...
                    </p>
                </div>
            )}

            {/* No bookings */}
            {!loading && filteredBookings.length === 0 && (
                <div className="bg-white rounded-xl shadow p-10 text-center">
                    <h2 className="text-xl font-semibold">
                        No bookings found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are no bookings for your venues yet.
                    </p>
                </div>
            )}

            {/* Table */}
            {!loading && filteredBookings.length > 0 && (
                <div className="bg-white rounded-xl shadow overflow-x-auto">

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
                                    Time
                                </th>

                                <th className="text-left p-4">
                                    Guests
                                </th>

                                <th className="text-left p-4">
                                    Amount
                                </th>

                                <th className="text-left p-4">
                                    Status
                                </th>

                                <th className="text-center p-4">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredBookings.map((booking) => (
                                <tr
                                    key={booking.id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="p-4 font-medium">
                                        {booking.customer_name || "-"}
                                    </td>

                                    <td className="p-4">
                                        {booking.venue_name || "-"}
                                    </td>

                                    <td className="p-4">
                                        {booking.booking_date || "-"}
                                    </td>

                                    <td className="p-4">
                                        {booking.time_slot_name || "-"}
                                    </td>

                                    <td className="p-4">
                                        {booking.guest_count || 0}
                                    </td>

                                    <td className="p-4 font-semibold">
                                        ₹
                                        {Number(
                                            booking.total_amount || 0
                                        ).toLocaleString("en-IN")}
                                    </td>

                                    <td className="p-4">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(
                                                booking.status
                                            )}`}
                                        >
                                            {booking.status}
                                        </span>
                                    </td>

                                    <td className="p-4">

                                        {booking.status === "PENDING" && (
                                            <div className="flex justify-center gap-2">

                                                <button
                                                    onClick={() =>
                                                        handleAccept(
                                                            booking.id
                                                        )
                                                    }
                                                    disabled={
                                                        actionLoading ===
                                                        booking.id
                                                    }
                                                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-lg"
                                                >
                                                    {actionLoading ===
                                                    booking.id
                                                        ? "Processing..."
                                                        : "Accept"}
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleReject(
                                                            booking.id
                                                        )
                                                    }
                                                    disabled={
                                                        actionLoading ===
                                                        booking.id
                                                    }
                                                    className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Reject
                                                </button>

                                            </div>
                                        )}

                                    </td>

                                </tr>
                            ))}

                        </tbody>
                    </table>

                </div>
            )}

        </div>
    );
}

export default OwnerBookings;