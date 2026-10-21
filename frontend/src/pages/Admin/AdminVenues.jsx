import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

function AdminVenues() {

    const [venues, setVenues] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchVenues = async () => {

            try {

                const response = await api.get(
                    "venues/admin/all-venues/"
                );

                console.log("Admin Venues:", response.data);

                setVenues(response.data);

            } catch (error) {

                console.log(
                    "Admin Venues Error:",
                    error.response?.data
                );

            } finally {

                setLoading(false);

            }

        };

        fetchVenues();

    }, []);


    const filteredVenues = venues.filter((venue) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            venue.name?.toLowerCase().includes(searchText) ||
            venue.location?.toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "ALL" ||
            venue.status === statusFilter;

        return matchesSearch && matchesStatus;

    });


    if (loading) {

        return (
            <div className="p-8 text-center">

                <p className="text-gray-500">
                    Loading venues...
                </p>

            </div>
        );

    }


    return (

        <div className="space-y-6">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold">
                    Venue Management
                </h1>

                <p className="text-gray-500 mt-2">
                    View and manage all venue listings.
                </p>

            </div>


            {/* Filters */}

            <div className="flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search venue or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full md:w-96 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border rounded-lg p-3"
                >

                    <option value="ALL">
                        All Status
                    </option>

                    <option value="PENDING">
                        Pending
                    </option>

                    <option value="APPROVED">
                        Approved
                    </option>

                    <option value="REJECTED">
                        Rejected
                    </option>

                </select>

            </div>


            {/* Venue table */}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="text-left p-4">
                                Venue
                            </th>

                            <th className="text-left p-4">
                                Owner
                            </th>

                            <th className="text-left p-4">
                                Location
                            </th>

                            <th className="text-left p-4">
                                Capacity
                            </th>

                            <th className="text-left p-4">
                                Price
                            </th>

                            <th className="text-left p-4">
                                Status
                            </th>

                            <th className="text-left p-4">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {filteredVenues.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="7"
                                    className="p-8 text-center text-gray-500"
                                >
                                    No venues found.
                                </td>

                            </tr>

                        ) : (

                            filteredVenues.map((venue) => (

                                <tr
                                    key={venue.id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="p-4">

                                        <div className="flex items-center gap-3">

                                            {venue.image && (

                                                <img
                                                    src={
                                                        venue.image.startsWith("http")
                                                            ? venue.image
                                                            : `http://127.0.0.1:8000${venue.image}`
                                                    }
                                                    alt={venue.name}
                                                    className="w-14 h-14 object-cover rounded-lg"
                                                />

                                            )}

                                            <div>

                                                <p className="font-semibold">
                                                    {venue.name}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    {venue.venue_type}
                                                </p>

                                            </div>

                                        </div>

                                    </td>


                                    <td className="p-4">

                                        {venue.owner_name}

                                    </td>


                                    <td className="p-4">
                                        {venue.location}
                                    </td>


                                    <td className="p-4">
                                        {venue.capacity}
                                    </td>


                                    <td className="p-4 font-semibold">
                                        ₹ {venue.price}
                                    </td>


                                    <td className="p-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                venue.status === "APPROVED"
                                                    ? "bg-green-100 text-green-700"
                                                    : venue.status === "PENDING"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {venue.status}
                                        </span>

                                    </td>


                                    <td className="p-4 text-center">

                                        <Link
                                            to={`/admin/venues/${venue.id}`}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                                        >
                                            View
                                        </Link>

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

export default AdminVenues;