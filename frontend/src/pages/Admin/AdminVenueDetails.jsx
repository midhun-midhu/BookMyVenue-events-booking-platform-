import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../services/api";

function AdminVenueDetails() {

    const { id } = useParams();

    const [venue, setVenue] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchVenue = async () => {

            try {

                const response = await api.get(
                    `venues/admin/venues/${id}/`
                );

                setVenue(response.data);

            } catch (error) {

                console.log(
                    "Venue Error:",
                    error.response?.data
                );

            } finally {

                setLoading(false);

            }

        };

        fetchVenue();

    }, [id]);


    if (loading) {

        return (
            <div className="p-8 text-center">
                Loading venue...
            </div>
        );

    }


    if (!venue) {

        return (
            <div className="p-8 text-center">
                Venue not found.
            </div>
        );

    }


    return (

        <div className="max-w-5xl mx-auto">

            <Link
                to="/admin/venues"
                className="text-blue-600 hover:underline"
            >
                ← Back to Venues
            </Link>


            <div className="bg-white rounded-xl shadow mt-6 overflow-hidden">

                {venue.image && (

                    <img
                        src={
                            venue.image.startsWith("http")
                                ? venue.image
                                : `http://127.0.0.1:8000${venue.image}`
                        }
                        alt={venue.name}
                        className="w-full h-80 object-cover"
                    />

                )}


                <div className="p-6">

                    <h1 className="text-3xl font-bold">
                        {venue.name}
                    </h1>

                    <p className="text-gray-600 mt-2">
                        🏛 {venue.venue_type}
                    </p>

                    <p className="text-gray-600 mt-2">
                        📍 {venue.location}
                    </p>

                    <p className="mt-2">
                        👤 Owner: <strong>{venue.owner_name}</strong>
                    </p>

                    <p className="mt-2">
                        📍 Address: {venue.address}
                    </p>

                    <p className="mt-2">
                        👥 Capacity: {venue.capacity}
                    </p>

                    <p className="mt-2 font-semibold">
                        ₹ {venue.price}
                    </p>

                    <p className="mt-4 text-gray-600">
                        {venue.description}
                    </p>


                    {/* Amenities */}

                    <div className="mt-6">

                        <h2 className="text-xl font-semibold mb-3">
                            Amenities
                        </h2>

                        <div className="flex flex-wrap gap-2">

                            {venue.amenities?.map((amenity) => (

                                <span
                                    key={amenity.id}
                                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                                >
                                    {amenity.name}
                                </span>

                            ))}

                        </div>

                    </div>


                    {/* Status */}

                    <div className="mt-6">

                        <span
                            className={`px-4 py-2 rounded-full text-sm font-medium ${
                                venue.status === "APPROVED"
                                    ? "bg-green-100 text-green-700"
                                    : venue.status === "PENDING"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                            }`}
                        >
                            {venue.status}
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminVenueDetails;
