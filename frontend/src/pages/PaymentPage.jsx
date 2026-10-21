import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "../components/PaymentForm";
import { useLocation } from "react-router-dom";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
);

function PaymentPage() {
  const location = useLocation();
  const booking = location.state;

  if (!booking) {
    return (
      <h1 className="text-center mt-10">
        No Booking Data Found
      </h1>
    );
  }

  if (!booking.clientSecret) {
    return (
      <h1 className="text-center mt-10">
        Payment information not found.
      </h1>
    );
  }

  return (
    <Elements
      stripe={stripePromise}
      options={{
        clientSecret: booking.clientSecret,
      }}
    >
      <PaymentForm booking={booking} />
    </Elements>
  );
}

export default PaymentPage;