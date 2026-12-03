
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/Homepage";
import AboutPage from "./pages/AboutPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import VenueDetailsPage from "./pages/VenueDetailsPage";
import CheckoutPage from "./pages/checkoutpage";
import WishlistPage from "./pages/WishlistPage";
import PaymentPage from "./pages/PaymentPage";
import BookingSuccessPage from "./pages/BookingSuccessPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import BookingDetailsPage from "./pages/BookingDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import EditProfilePage from "./pages/EditProfilePage";
import ChangePasswordPage from "./pages/ChangePasswordPage";

import OwnerSidebar from "./components/Owner/OwnerSidebar";

import OwnerDashboard from "./pages/Owner/OwnerDashboard";
import MyVenues from "./pages/Owner/MyVenues";
import AddVenue from "./pages/Owner/AddVenue";
import EditVenue from "./pages/Owner/EditVenue";
import OwnerBookings from "./pages/Owner/OwnerBookings";
import OwnerAnalytics from "./pages/Owner/OwnerAnalytics";
import OwnerPayments from "./pages/Owner/OwnerPayments";
import OwnerProfile from "./pages/Owner/OwnerProfile";
import BecomeOwnerPage from "./pages/Owner/BecomeOwnerPage";


import OwnerProtectedRoute from "./components/Owner/OwnerProtectedRoute";
import OwnerLayout from "./layouts/OwnerLayout";

// admin
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminVenueApproval from "./pages/Admin/AdminVenueApproval";
import AdminUsers from "./pages/Admin/AdminUsers";
import AdminVenues from "./pages/Admin/AdminVenues";
import AdminVenueDetails from "./pages/Admin/AdminVenueDetails";
import AdminBookings from "./pages/Admin/AdminBookings";
import AdminBookingDetails from "./pages/Admin/AdminBookingDetails";
import AdminPayments from "./pages/Admin/AdminPayments";
import AdminAnalytics from "./pages/Admin/AdminAnalytics";

function App() {

  return (
    <Routes>

      <Route
        path="/"element={<HomePage />}
      />
      <Route path="/about" element={<AboutPage />} 
      />
      <Route
        path="/register"element={<RegisterPage />}
      />
      <Route
        path="/login"element={<LoginPage />}
      />
      <Route
        path="/venues/:id"element={<VenueDetailsPage />}
      />
      <Route
        path="/checkout"element={<CheckoutPage />}
      />
      <Route
        path="/wishlist"element={<WishlistPage />}
      />
      <Route
        path="/payment"element={<PaymentPage />}
      />
      <Route
        path="/booking-success"element={<BookingSuccessPage />}
      />

      <Route
        path="/my-bookings"element={<MyBookingsPage />}
      />
      <Route
        path="/my-bookings/:id"element={<BookingDetailsPage />}
      />
      <Route
        path="/profile"element={<ProfilePage />}
      />
      <Route
        path="/edit-profile"element={<EditProfilePage />}
      />
      <Route
        path="/change-password"element={<ChangePasswordPage />}
      />


      <Route path="/owner/ownersidebar" element={<OwnerSidebar />} />
      <Route path="/owner/become-owner" element={<BecomeOwnerPage />} />

      {/* sidebar */}
        <Route path="/owner"element={
                    <OwnerProtectedRoute>
                        <OwnerLayout />
                    </OwnerProtectedRoute>
                }
            >
            <Route path="dashboard" element={<OwnerDashboard />} />

            <Route path="my-venues" element={<MyVenues />} />

            <Route path="add-venue" element={<AddVenue />} />

            <Route path="edit-venue/:id" element={<EditVenue />} />

            <Route path="bookings" element={<OwnerBookings />} />

            <Route path="analytics" element={<OwnerAnalytics />} />

            <Route path="payments" element={<OwnerPayments />} />

            <Route path="profile" element={<OwnerProfile />} />


        </Route>

        {/* admin */}

        <Route path="/admin" element={<AdminProtectedRoute><AdminLayout /></AdminProtectedRoute>}>
        
            <Route path="dashboard" element={<AdminDashboard />} />

            <Route path="venue-approval" element={<AdminVenueApproval />}/>

            <Route path="users" element={<AdminUsers />}/>

            <Route path="venues" element={<AdminVenues />}/>

            <Route path="venues/:id" element={<AdminVenueDetails />}/>

            <Route path="bookings" element={<AdminBookings />}/>
            
            <Route path="bookings/:id"element={<AdminBookingDetails />}/>

            <Route path="payments"element={<AdminPayments />}/>

            <Route path="analytics" element={<AdminAnalytics />}/>

        </Route>



    </Routes>
  );
}

export default App;