import {
  FaHome,
  FaBuilding,
  FaPlusCircle,
  FaCalendarAlt,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useLocation,useNavigate } from "react-router-dom";

function OwnerSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {name: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Dashboard",
      path: "/owner/dashboard",
      icon: <FaHome />,
    },
    {
      name: "My Venues",
      path: "/owner/my-venues",
      icon: <FaBuilding />,
    },
    {
      name: "Add Venue",
      path: "/owner/add-venue",
      icon: <FaPlusCircle />,
    },
    {
      name: "Bookings",
      path: "/owner/bookings",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Profile",
      path: "/owner/profile",
      icon: <FaUser />,
    },
  ];


    const handleLogout = () => {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("isOwner");
      localStorage.removeItem("isAdmin");

      navigate("/login", { replace: true });
  };

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white flex flex-col">

      {/* Logo */}

      <div className="p-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold text-blue-400">
          BookMyVenue
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          Venue Owner Panel
        </p>

      </div>

      {/* Navigation */}

      <nav className="flex-1 mt-6 px-3">

        {menuItems.map((item) => (

          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all duration-200

            ${
              location.pathname === item.path
                ? "bg-blue-600 text-white shadow-lg"
                : "hover:bg-slate-800 text-gray-300"
            }`}
          >

            <span className="text-lg">
              {item.icon}
            </span>

            <span className="font-medium">
              {item.name}
            </span>

          </Link>

        ))}

      </nav>

      {/* Logout */}

      <div className="p-4 border-t border-slate-700">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition rounded-lg py-3"
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </aside>
  );
}

export default OwnerSidebar;