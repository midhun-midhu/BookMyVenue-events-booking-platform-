import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function AdminBookingDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBooking();
    }, [id]);

    const fetchBooking = async () => {

        try {

            const response = await api.get(
                `bookings/admin/${id}/`
            );

            setBooking(response.data);

        } catch (error) {

            console.error(
                "Error fetching booking:",
                error.response?.data || error
            );

        } finally {

            setLoading(false);

        }
    };

    const getStatusClass = (status) => {

        switch (status) {

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "ACCEPTED":
                return "bg-green-100 text-green-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-gray-100 text-gray-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    if (loading) {
        return (
            <div className="text-center py-10">
                <p className="text-gray-500">
                    Loading booking details...
                </p>
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500">
                    Booking not found.
                </p>

                <button
                    onClick={() => navigate("/admin/bookings")}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Back to Bookings
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}

            <div className="flex items-center justify-between">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Booking Details
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Booking #{booking.id}
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/bookings")}
                    className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900"
                >
                    ← Back
                </button>

            </div>


            {/* Main card */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Venue */}

                    <div>

                        <h2 className="text-xl font-semibold mb-4">
                            Venue Information
                        </h2>

                        {booking.venue_image && (
                            <img
                                src={`http://127.0.0.1:8000${booking.venue_image}`}
                                alt={booking.venue_name}
                                className="w-full h-64 object-cover rounded-xl mb-4"
                            />
                        )}

                        <div className="space-y-3">

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Venue
                                </p>

                                <p className="font-semibold text-lg">
                                    {booking.venue_name}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Location
                                </p>

                                <p>
                                    {booking.venue_location}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Owner
                                </p>

                                <p>
                                    {booking.owner_name || "-"}
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* Booking */}

                    <div>

                        <h2 className="text-xl font-semibold mb-4">
                            Booking Information
                        </h2>

                        <div className="space-y-4">

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Customer
                                </p>

                                <p className="font-semibold">
                                    {booking.customer_name || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Booking Date
                                </p>

                                <p>
                                    {booking.booking_date || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Time Slot
                                </p>

                                <p>
                                    {booking.time_slot_name || "-"}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Guest Count
                                </p>

                                <p>
                                    {booking.guest_count || 0}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Total Amount
                                </p>

                                <p className="text-xl font-bold">
                                    ₹
                                    {Number(
                                        booking.total_amount || 0
                                    ).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 text-sm">
                                    Status
                                </p>

                                <span
                                    className={`inline-block mt-1 px-4 py-2 rounded-full text-sm font-semibold ${getStatusClass(
                                        booking.status
                                    )}`}
                                >
                                    {booking.status}
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminBookingDetails;