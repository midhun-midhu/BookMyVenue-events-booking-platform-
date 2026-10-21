import { Link, Outlet, useNavigate } from "react-router-dom";

function AdminLayout() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("isOwner");
        localStorage.removeItem("isAdmin");

        navigate("/login");

    };

    return (

        <div className="min-h-screen bg-gray-100 flex">

            {/* Sidebar */}

            <aside className="w-64 bg-gray-900 text-white p-6">

                <h1 className="text-2xl font-bold mb-8">
                    BookMyVenue
                </h1>

                <p className="text-gray-400 text-sm mb-6">
                    Admin Panel
                </p>

                <nav className="space-y-2">

                    <Link
                        to="/admin/dashboard"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        📊 Dashboard
                    </Link>

                    <Link
                        to="/admin/venue-approval"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        🏛 Venue Approval
                    </Link>

                    <Link
                        to="/admin/users"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        👥 Users
                    </Link>

                    <Link
                        to="/admin/venues"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        🏢 Venues
                    </Link>

                    <Link
                        to="/admin/bookings"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        📅 Bookings
                    </Link>

                    <Link
                        to="/admin/payments"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        💳 Payments
                    </Link>

                    <Link
                        to="/admin/analytics"
                        className="block px-4 py-3 rounded-lg hover:bg-gray-800"
                    >
                        📈 Analytics
                    </Link>

                </nav>


                <button
                    onClick={handleLogout}
                    className="w-full mt-8 bg-red-600 hover:bg-red-700 py-3 rounded-lg"
                >
                    🚪 Logout
                </button>

            </aside>


            {/* Main Content */}

            <main className="flex-1 p-8">

                <Outlet />

            </main>

        </div>

    );

}

export default AdminLayout;