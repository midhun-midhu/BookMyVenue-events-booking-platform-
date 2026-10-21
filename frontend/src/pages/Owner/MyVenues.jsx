import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MyVenues() {

const [venues, setVenues] = useState([]);

useEffect(() => {

    const fetchVenues = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await axios.get(

                "http://127.0.0.1:8000/api/venues/owner/my-venues/",

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            setVenues(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    fetchVenues();

}, []);


const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this venue?"
    );

    if (!confirmDelete) return;

    try {

        const token = localStorage.getItem("access");

        await axios.delete(

            `http://127.0.0.1:8000/api/venues/delete/${id}/`,

            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }

        );

        alert("Venue deleted successfully.");

        setVenues(
            venues.filter(
                (venue) => venue.id !== id
            )
        );

    } catch (error) {

        console.log(error);

        alert("Failed to delete venue.");

    }

};

    return (

        <div className="space-y-8">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-3xl font-bold">

                        My Venues

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Manage all your venue listings.

                    </p>

                </div>

                <Link
                    to="/owner/add-venue"
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                >

                    + Add Venue

                </Link>

            </div>

            {/* Search */}

            <input
                type="text"
                placeholder="Search Venue..."
                className="w-full border rounded-lg p-3"
            />

            {/* Venue Cards */}

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

                {venues.map((venue) => (

                    <div
                        key={venue.id}
                        className="bg-white rounded-xl shadow overflow-hidden"
                    >

                        <img
                            src={`http://127.0.0.1:8000${venue.image}`}
                            alt={venue.name}
                            className="w-full h-52 object-cover"
                        />

                        <div className="p-5">

                            <h2 className="text-xl font-bold">

                                {venue.name}

                            </h2>

                            <p className="text-gray-600 mt-2">

                                📍 {venue.location}

                            </p>

                            <p className="mt-2">

                                👥 Capacity : {venue.capacity}

                            </p>

                            <p className="mt-2 font-semibold">

                                ₹ {venue.price}

                            </p>

                            <div className="mt-3">

                                <span
                                    className={`px-3 py-1 rounded-full text-sm

                                    ${
                                        venue.status === "Approved"

                                            ? "bg-green-100 text-green-700"

                                            : "bg-yellow-100 text-yellow-700"
                                    }`}
                                >

                                    {venue.status}

                                </span>

                            </div>

                            <div className="flex gap-3 mt-5">

                                <Link
                                    to={`/owner/edit-venue/${venue.id}`}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-center hover:bg-blue-700"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => handleDelete(venue.id)}
                                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default MyVenues;