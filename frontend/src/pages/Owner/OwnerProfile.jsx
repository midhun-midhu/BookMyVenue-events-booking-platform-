import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function OwnerProfile() {

    const [owner, setOwner] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchOwnerProfile();
    }, []);

    const fetchOwnerProfile = async () => {

        try {

            const response = await api.get(
                "owner/profile/"
            );

            setOwner(response.data);

        } catch (error) {

            console.error(
                "Owner profile error:",
                error.response?.data || error
            );

            setError(
                error.response?.data?.detail ||
                "Unable to load profile."
            );

        } finally {

            setLoading(false);

        }
    };


    if (loading) {

        return (
            <div className="flex justify-center items-center h-64">

                <p className="text-gray-500">
                    Loading profile...
                </p>

            </div>
        );
    }


    if (error) {

        return (
            <div className="max-w-4xl mx-auto">

                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-6 text-center">
                    {error}
                </div>

            </div>
        );
    }


    if (!owner) {
        return null;
    }


    const fullName = `${owner.first_name || ""} ${owner.last_name || ""}`.trim();

    const initials =
        `${owner.first_name?.[0] || ""}${owner.last_name?.[0] || ""}`
            .toUpperCase() || "O";


    const imageUrl = owner.profile_image
        ? owner.profile_image.startsWith("http")
            ? owner.profile_image
            : `http://127.0.0.1:8000${owner.profile_image}`
        : null;


    return (

        <div className="max-w-4xl mx-auto">

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">


                {/* Header */}

                <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-10 text-white">

                    <h1 className="text-3xl font-bold">
                        Owner Profile
                    </h1>

                    <p className="text-blue-100 mt-2">
                        Manage your account information
                    </p>

                </div>


                {/* Profile section */}

                <div className="p-8">


                    {/* Profile Image */}

                    <div className="flex flex-col items-center">

                        {imageUrl ? (

                            <img
                                src={imageUrl}
                                alt={fullName || "Owner"}
                                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-lg"
                            />

                        ) : (

                            <div className="w-32 h-32 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold border-4 border-blue-200 shadow-lg">
                                {initials}
                            </div>

                        )}


                        <h2 className="text-2xl font-bold mt-4 text-gray-800">

                            {fullName || owner.username}

                        </h2>


                        <p className="text-gray-500 mt-1">

                            {owner.email || "-"}

                        </p>


                        {/* Owner Status */}

                        <div className="flex gap-3 mt-4">

                            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-100 text-blue-700">
                                Owner
                            </span>


                            {owner.is_approved ? (

                                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-green-100 text-green-700">
                                    Approved
                                </span>

                            ) : (

                                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-700">
                                    Pending Approval
                                </span>

                            )}

                        </div>

                    </div>


                    {/* Information */}

                    <div className="grid md:grid-cols-2 gap-6 mt-10">


                        {/* Username */}

                        <div>

                            <label className="text-sm text-gray-500">
                                Username
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.username || "-"}
                            </div>

                        </div>


                        {/* Business Name */}

                        <div>

                            <label className="text-sm text-gray-500">
                                Business Name
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.business_name || "-"}
                            </div>

                        </div>


                        {/* Phone */}

                        <div>

                            <label className="text-sm text-gray-500">
                                Phone Number
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.phone || "-"}
                            </div>

                        </div>


                        {/* Email */}

                        <div>

                            <label className="text-sm text-gray-500">
                                Email
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.email || "-"}
                            </div>

                        </div>


                        {/* First Name */}

                        <div>

                            <label className="text-sm text-gray-500">
                                First Name
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.first_name || "-"}
                            </div>

                        </div>


                        {/* Last Name */}

                        <div>

                            <label className="text-sm text-gray-500">
                                Last Name
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.last_name || "-"}
                            </div>

                        </div>


                        {/* Address */}

                        <div className="md:col-span-2">

                            <label className="text-sm text-gray-500">
                                Address
                            </label>

                            <div className="border border-gray-200 bg-gray-50 rounded-lg p-3 mt-2">
                                {owner.address || "-"}
                            </div>

                        </div>

                    </div>


                    {/* Buttons */}

                    <div className="flex flex-col md:flex-row gap-4 mt-10">

                        <Link
                            to="/edit-profile"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg font-medium transition"
                        >
                            Edit Profile
                        </Link>


                        <Link
                            to="/change-password"
                            className="flex-1 bg-gray-800 hover:bg-black text-white text-center py-3 rounded-lg font-medium transition"
                        >
                            Change Password
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerProfile;