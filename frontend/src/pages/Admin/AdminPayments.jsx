import { useEffect, useState } from "react";
import api from "../../services/api";

function AdminPayments() {

    const [payments, setPayments] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {

        try {

            const response = await api.get(
                "payments/admin/all/"
            );

            setPayments(response.data);

        } catch (error) {

            console.error(
                "Error fetching payments:",
                error.response?.data || error
            );

        } finally {

            setLoading(false);

        }
    };

    const filteredPayments = payments.filter((payment) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            payment.customer_name
                ?.toLowerCase()
                .includes(searchText) ||

            payment.venue_name
                ?.toLowerCase()
                .includes(searchText) ||

            payment.owner_name
                ?.toLowerCase()
                .includes(searchText) ||

            payment.transaction_id
                ?.toLowerCase()
                .includes(searchText);

        const matchesStatus =
            statusFilter === "ALL" ||
            payment.payment_status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusClass = (status) => {

        switch (status) {

            case "SUCCEEDED":
            case "SUCCESS":
                return "bg-green-100 text-green-700";

            case "PENDING":
                return "bg-yellow-100 text-yellow-700";

            case "FAILED":
                return "bg-red-100 text-red-700";

            case "CANCELLED":
                return "bg-gray-100 text-gray-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const totalAmount = filteredPayments.reduce(
        (sum, payment) =>
            sum + Number(payment.amount || 0),
        0
    );

    if (loading) {

        return (
            <div className="flex justify-center items-center h-64">

                <p className="text-gray-500">
                    Loading payments...
                </p>

            </div>
        );
    }

    return (

        <div className="space-y-8">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold text-gray-800">
                    Payment Management
                </h1>

                <p className="text-gray-500 mt-2">
                    View and monitor all customer payments.
                </p>

            </div>


            {/* Summary */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Payments
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {filteredPayments.length}
                    </h2>

                </div>


                <div className="bg-white rounded-xl shadow p-6">

                    <p className="text-gray-500">
                        Total Amount
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        ₹
                        {totalAmount.toLocaleString(
                            "en-IN"
                        )}
                    </h2>

                </div>

            </div>


            {/* Search + Filter */}

            <div className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search customer, venue, owner or transaction..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />


                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                    className="border border-gray-300 rounded-lg px-4 py-3"
                >

                    <option value="ALL">
                        All Status
                    </option>

                    <option value="SUCCEEDED">
                        Succeeded
                    </option>

                    <option value="PENDING">
                        Pending
                    </option>

                    <option value="FAILED">
                        Failed
                    </option>

                    <option value="CANCELLED">
                        Cancelled
                    </option>

                </select>

            </div>


            {/* Table */}

            {filteredPayments.length === 0 ? (

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <h2 className="text-xl font-semibold">
                        No payments found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are no payment records matching your search.
                    </p>

                </div>

            ) : (

                <div className="bg-white rounded-xl shadow overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="text-left p-4">
                                    ID
                                </th>

                                <th className="text-left p-4">
                                    Customer
                                </th>

                                <th className="text-left p-4">
                                    Venue
                                </th>

                                <th className="text-left p-4">
                                    Owner
                                </th>

                                <th className="text-left p-4">
                                    Booking Date
                                </th>

                                <th className="text-left p-4">
                                    Amount
                                </th>

                                <th className="text-left p-4">
                                    Transaction
                                </th>

                                <th className="text-left p-4">
                                    Status
                                </th>

                                <th className="text-left p-4">
                                    Created
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredPayments.map((payment) => (

                                <tr
                                    key={payment.id}
                                    className="border-b hover:bg-gray-50"
                                >

                                    <td className="p-4">
                                        #{payment.id}
                                    </td>


                                    <td className="p-4 font-medium">
                                        {payment.customer_name || "-"}
                                    </td>


                                    <td className="p-4">
                                        {payment.venue_name || "-"}
                                    </td>


                                    <td className="p-4">
                                        {payment.owner_name || "-"}
                                    </td>


                                    <td className="p-4">
                                        {payment.booking_date || "-"}
                                    </td>


                                    <td className="p-4 font-semibold">
                                        ₹
                                        {Number(
                                            payment.amount || 0
                                        ).toLocaleString(
                                            "en-IN"
                                        )}
                                    </td>


                                    <td className="p-4">

                                        <span className="text-xs font-mono text-gray-600">
                                            {payment.transaction_id || "-"}
                                        </span>

                                    </td>


                                    <td className="p-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusClass(
                                                payment.payment_status
                                            )}`}
                                        >
                                            {payment.payment_status}
                                        </span>

                                    </td>


                                    <td className="p-4">

                                        {payment.created_at
                                            ? new Date(
                                                  payment.created_at
                                              ).toLocaleDateString(
                                                  "en-IN"
                                              )
                                            : "-"}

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

export default AdminPayments;