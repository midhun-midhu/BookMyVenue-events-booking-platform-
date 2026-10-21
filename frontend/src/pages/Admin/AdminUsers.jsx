import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminUsers() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchUsers = async () => {

            try {

                const response = await api.get(
                    "owner/admin/users/"
                );

                console.log("Users:", response.data);

                setUsers(response.data);

            } catch (error) {

                console.log(
                    "Users Error:",
                    error.response?.data
                );

            } finally {

                setLoading(false);
            }

        };

        fetchUsers();

    }, []);


    const filteredUsers = users.filter((user) => {

        const searchText = search.toLowerCase();

        return (
            user.username?.toLowerCase().includes(searchText) ||
            user.email?.toLowerCase().includes(searchText) ||
            user.first_name?.toLowerCase().includes(searchText) ||
            user.last_name?.toLowerCase().includes(searchText)
        );

    });


    if (loading) {

        return (
            <div className="p-8 text-center">
                <p className="text-gray-500">
                    Loading users...
                </p>
            </div>
        );

    }


    return (

        <div className="space-y-6">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold">
                    User Management
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage registered users and owners.
                </p>

            </div>


            {/* Search */}

            <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-96 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />


            {/* Users table */}

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="text-left p-4">
                                Username
                            </th>

                            <th className="text-left p-4">
                                Email
                            </th>

                            <th className="text-left p-4">
                                Role
                            </th>

                            <th className="text-left p-4">
                                Status
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {filteredUsers.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="4"
                                    className="p-8 text-center text-gray-500"
                                >
                                    No users found.
                                </td>

                            </tr>

                        ) : (

                            filteredUsers.map((user) => (

                                <tr
                                    key={user.id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="p-4 font-medium">
                                        {user.username}
                                    </td>

                                    <td className="p-4">
                                        {user.email || "—"}
                                    </td>

                                    <td className="p-4">

                                        {user.is_staff ? (

                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                                                Admin
                                            </span>

                                        ) : user.is_owner ? (

                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                                Owner
                                            </span>

                                        ) : (

                                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                User
                                            </span>

                                        )}

                                    </td>

                                    <td className="p-4">

                                        {user.is_active ? (

                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                Active
                                            </span>

                                        ) : (

                                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                                                Inactive
                                            </span>

                                        )}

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

export default AdminUsers;