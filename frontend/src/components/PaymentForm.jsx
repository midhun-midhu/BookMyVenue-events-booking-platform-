import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import { useNavigate } from "react-router-dom";
import api from "../services/api";

function PaymentForm({ booking }) {

  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    console.log("========== PAYMENT START ==========");
    console.log("Booking:", booking);
    console.log("Booking ID:", booking?.id);
    console.log("Stripe:", stripe);
    console.log("Elements:", elements);

    if (!stripe || !elements) {
      console.log("Stripe or Elements not ready");
      return;
    }

    try {

      console.log("Confirming Stripe payment...");

      const { error, paymentIntent } =
        await stripe.confirmPayment({
          elements,
          redirect: "if_required",
        });

      console.log("Stripe Error:", error);
      console.log("Payment Intent:", paymentIntent);

      // Stripe error
      if (error) {

        console.log(
          "STRIPE PAYMENT ERROR:",
          error.message
        );

        alert(error.message);

        return;
      }

      // No PaymentIntent returned
      if (!paymentIntent) {

        console.log(
          "No paymentIntent returned from Stripe"
        );

        alert("Payment response was not received.");

        return;
      }

      // Check payment status
      console.log(
        "PAYMENT STATUS:",
        paymentIntent.status
      );

      if (paymentIntent.status !== "succeeded") {

        console.log(
          "Payment not successful:",
          paymentIntent.status
        );

        alert(
          `Payment status: ${paymentIntent.status}`
        );

        return;
      }

      console.log(
        "Stripe payment succeeded!"
      );

      // Save payment in Django
      console.log(
        "Saving payment to database..."
      );

      const response = await api.post(
        "payments/save-successful/",
        {
          booking_id: booking.id,
          payment_intent_id: paymentIntent.id,
        }
      );

      console.log(
        "PAYMENT SAVED:",
        response.data
      );

      console.log(
        "========== PAYMENT COMPLETE =========="
      );

      navigate("/booking-success", {
        state: booking,
      });

    } catch (error) {

      console.error(
        "PAYMENT ERROR:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.error ||
        "Payment Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg"
      >

        <h1 className="text-3xl font-bold text-center mb-6">
          Online Payment
        </h1>

        <div className="border rounded p-4 bg-gray-50">
          <PaymentElement />
        </div>

        <button
          type="submit"
          disabled={!stripe || !elements}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white p-3 rounded"
        >
          Pay Now
        </button>

      </form>

    </div>
  );
}

export default PaymentForm;