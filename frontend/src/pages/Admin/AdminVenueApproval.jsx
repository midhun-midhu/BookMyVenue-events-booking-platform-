import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminVenueApproval() {

    const [venues, setVenues] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingVenues = async () => {

        try {

            const response = await api.get(
                "venues/admin/pending-venues/"
            );

            console.log("Pending Venues:", response.data);

            setVenues(response.data);

        } catch (error) {

            console.log(
                "Pending Venues Error:",
                error.response?.data
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchPendingVenues();

    }, []);


const handleApprove = async (id) => {

    try {

        await api.patch(
            `venues/admin/approve-venue/${id}/`
        );

        alert("Venue approved successfully");

        setVenues(
            venues.filter(
                (venue) => venue.id !== id
            )
        );

    } catch (error) {

        console.log(
            "Approve Error:",
            error.response?.data
        );

        alert("Failed to approve venue");

    }

};


const handleReject = async (id) => {

    const confirmReject = window.confirm(
        "Are you sure you want to reject this venue?"
    );

    if (!confirmReject) {
        return;
    }

    try {

        await api.patch(
            `venues/admin/reject-venue/${id}/`
        );

        alert("Venue rejected successfully");

        setVenues(
            venues.filter(
                (venue) => venue.id !== id
            )
        );

    } catch (error) {

        console.log(
            "Reject Error:",
            error.response?.data
        );

        alert("Failed to reject venue");

    }

};


    if (loading) {

        return (

            <div className="p-8 text-center">

                <p className="text-gray-500">
                    Loading pending venues...
                </p>

            </div>

        );

    }


    return (

        <div className="space-y-8">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold">
                    Venue Approval
                </h1>

                <p className="text-gray-500 mt-2">
                    Review and manage venue approval requests.
                </p>

            </div>


            {/* Empty State */}

            {venues.length === 0 ? (

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <h2 className="text-xl font-semibold">
                        No Pending Venues
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are no venues waiting for approval.
                    </p>

                </div>

            ) : (


                /* Venue List */

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

                    {venues.map((venue) => (

                        <div
                            key={venue.id}
                            className="bg-white rounded-xl shadow overflow-hidden"
                        >

                            {/* Image */}

                            {venue.image && (

                                <img
                                    src={
                                        venue.image.startsWith("http")
                                            ? venue.image
                                            : `http://127.0.0.1:8000${venue.image}`
                                    }
                                    alt={venue.name}
                                    className="w-full h-52 object-cover"
                                />

                            )}


                            {/* Details */}

                            <div className="p-5">

                                <h2 className="text-xl font-bold">
                                    {venue.name}
                                </h2>


                                <p className="text-gray-600 mt-2">
                                    📍 {venue.location}
                                </p>


                                <p className="mt-2">
                                    🏛 {venue.venue_type}
                                </p>


                                <p className="mt-2">
                                    👥 Capacity: {venue.capacity}
                                </p>


                                <p className="mt-2 font-semibold">
                                    ₹ {venue.price}
                                </p>


                                <p className="text-gray-500 text-sm mt-2">
                                    {venue.description}
                                </p>


                                {/* Amenities */}

                                {venue.amenities?.length > 0 && (

                                    <div className="flex flex-wrap gap-2 mt-4">

                                        {venue.amenities.map(
                                            (amenity) => (

                                                <span
                                                    key={amenity.id}
                                                    className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs"
                                                >
                                                    {amenity.name}
                                                </span>

                                            )
                                        )}

                                    </div>

                                )}


                                {/* Status */}

                                <div className="mt-4">

                                    <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-700">

                                        {venue.status}

                                    </span>

                                </div>


                                {/* Buttons */}

                                <div className="flex gap-3 mt-5">

                                    <button
                                        onClick={() =>
                                            handleApprove(venue.id)
                                        }
                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
                                    >
                                        Approve
                                    </button>


                                    <button
                                        onClick={() =>
                                            handleReject(venue.id)
                                        }
                                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                                    >
                                        Reject
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default AdminVenueApproval;