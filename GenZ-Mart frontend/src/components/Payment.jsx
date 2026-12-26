import { useState } from "react";
import { useCart } from "./CartContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../api";

const formatPrice = (amount) =>
  Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
const Payment = () => {
  const { cartItems , clearCart } = useCart();
  const { state } = useLocation();
  const navigate = useNavigate();

  const items = state?.items ?? cartItems;
  const subtotal =
    state?.subtotal ??
    items.reduce(
      (total, item) => total + Number(item.price) * Number(item.quantity),
      0,
    );
  const gst = state?.gst ?? Math.round(subtotal * 3) / 100;
  const platformFee = state?.platformFee ?? 10;
  const total = state?.total ?? subtotal + gst + platformFee;
  const shippingAddress = state?.shippingAddress;
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [openPaymentMethod, setOpenPaymentMethod] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const paymentStatus =
    paymentMethod === "Cash on delivery" ? "pending" : "paid";

  const openPaymentOptions = () => {
    setOpenPaymentMethod(true);
  };

  const handlePaymentComplete = async () => {
    setPaymentError("");
    setIsSubmitting(true);

    const orderRequest = {
      shippingAddress,
      items: items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
      paymentStatus,
      isPaymentCompleted: paymentStatus === "paid",
    };

    console.log(orderRequest);

    try {
      await api.post("/placeOrder", orderRequest, { withCredentials: true });
       clearCart();
      setPaymentComplete(true); 
    } catch (error) {
      console.error("Unable to place order:", error);
      setPaymentError("Unable to place the order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="container mt-4">
        <div className="alert alert-info">
          Your cart is empty.
          <Link to="/store">Continue shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <div className="container mt-4">
        <div className="card col-lg-10 border-black mx-auto">
          <h1 className="fw-bold fs-2 text-center text-primary mt-3">
            Order Details
          </h1>
          <hr></hr>
          <div className="m-4">
            {items.map((item) => (
              <div key={item.id}>
                <span className="fw-bold">
                  {item.productName} × {item.quantity}
                </span>
                <br></br>
                <span>{formatPrice(Number(item.price))}</span>
                <br></br>
                <span>
                  Subtotal:
                  {formatPrice(Number(item.price) * Number(item.quantity))}
                </span>
                <hr></hr>
              </div>
            ))}
            <div className="d-flex justify-content-between mt-3">
              <span>Subtotal:</span>
              <span>{formatPrice(Number(subtotal))}</span>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <span>GST (3%):</span>
              <span>{formatPrice(Number(gst))}</span>
            </div>
            <br></br>
            <div className="d-flex justify-content-between">
              <span>Platform fee:</span>
              <span>{formatPrice(Number(platformFee))}</span>
            </div>
            <div className="d-flex justify-content-between border-top mt-3 pt-3 fw-bold">
              <span>Total:</span>
              <span>{formatPrice(Number(total))}</span>
            </div>
          </div>
        </div>
        {paymentComplete ? (
          <div className="alert alert-success mt-4" role="status">
            <h2 className="h5">
              Payment status: {paymentStatus}. Order confirmed.
            </h2>
            <p className="mb-0">
              Shipped in 4 days to {shippingAddress || "No address provided"}
            </p>
            <button
              type="button"
              className="btn btn-success d-block mt-3"
              onClick={() => navigate("/store")}
            >
              Continue shopping
            </button>
          </div>
        ) : openPaymentMethod ? (
          <>
            <div
              className="card mx-auto col-lg-10"
              style={{ backgroundColor: "#37c8c8", marginTop: "20px" }}
            >
              <h3 className="text-center  ">Choose a payment method</h3>
              <label
                htmlFor="payment-method"
                className="form-label"
                style={{ fontSize: "20px" }}
              >
                Payment method:
              </label>
              <select
                id="payment-method"
                className="form-select"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
              >
                <option>UPI</option>
                <option>Credit or debit card</option>
                <option>Cash on delivery</option>
              </select>
              <button
                type="button"
                className="btn btn-primary mt-4"
                onClick={handlePaymentComplete}
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Processing..."
                  : paymentMethod === "Cash on delivery"
                    ? "Confirm order"
                    : `Pay ${formatPrice(total)} (demo)`}
              </button>
              {paymentError && (
                <p className="alert alert-danger mt-3 mb-0" role="alert">
                  {paymentError}
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="card col-lg-8 mx-auto mt-4">
            <button
              className="btn btn-lg btn-primary"
              onClick={openPaymentOptions}
            >
              Pay Now
            </button>
          </div>
        )}
        {!paymentComplete && (
          <div className="text-center mt-3">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => navigate("/cart")}
              disabled={isSubmitting}
            >
              Cancel Payment
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Payment;
