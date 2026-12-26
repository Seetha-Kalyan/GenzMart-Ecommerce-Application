import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import { UserContext } from "./UserContext";

const Cart = () => {
  const { cartItems, removeFromCart, onQuantityIncrease, onQuantityDecrease } =
    useCart();

  const [shippingAddress, setShipingAddress] = useState("");

  const userContext = useContext(UserContext);

  const navigate = useNavigate();

  const location = useLocation();

  const totalPrice = cartItems.reduce((total, item) => {
    return total + Number(item.price) * Number(item.quantity);
  }, 0);

  const gst = Math.round(totalPrice * 3) / 100;

  const totalCost = totalPrice + gst + 10;

  const onClickPlaceOrder = () => {
    const checkoutState = {
      items: cartItems,
      shippingAddress,
      gst,
      subtotal: totalPrice,
      platformFee: 10,
      total: totalCost,
    };

    if (!userContext.user.isLoggedIn) {
      navigate("/login", {
        state: {
          from: location.pathname,
          checkout: checkoutState,
        },
      });
      return;
    }

    navigate("/payment", {
      state: checkoutState,
    });
  };
  return (
    <>
      <h1
        className="text-center text-white mb-4"
        style={{ backgroundColor: "rgb(4, 13, 22)" }}
      >
        Cart Items
      </h1>
      <main className="container-fluid my-4">
        {cartItems.length === 0 ? (
          <div className="text-center">
            <p>Your cart is empty.</p>
            <Link to="/store" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="row">
            <Link to="/store" style={{ textDecoration: "none" }}>
              <i className="fa-solid fa-left-long"></i>
              Get Back To Store
            </Link>
            <div className="card bg-white col-lg-6 m-2 ">
              <div className="col-lg-12  my-2 ">
                {cartItems.map((item) => (
                  <article
                    key={item.id}
                    className="card p-3 d-flex flex-row align-items-center mb-3"
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      style={{
                        width: "120px",
                        height: "150px",
                        objectFit: "cover",
                        marginRight: "10px",
                        borderRadius: "15px",
                      }}
                    />
                    <div className="flex-grow-1">
                      <h2 className="h5 fw-bold">{item.productName}</h2>
                      <p
                        style={{
                          fontStyle: "italic",
                          fontFamily: "Roboto",
                          fontWeight: "initial",
                        }}
                      >
                        {item.description}
                      </p>
                      <p className="mb-2 text-dark fw-400">
                        ₹ {Number(item.price).toLocaleString("en-IN")} each
                      </p>
                      <p className="mb-1 fw-bold">
                        <button
                          onClick={() => onQuantityDecrease(item.id)}
                          className="btn bth-sm btn-outline-dark p-0 m-1"
                        >
                          <i className="fa-solid fa-minus"></i>
                        </button>
                        {"   "}
                        <span
                          className="badge text-white rounded-2 px-3 py-2"
                          style={{ backgroundColor: "rgb(11, 31, 99)" }}
                        >
                          {item.quantity}
                        </span>
                        {"   "}
                        <button
                          onClick={() => {
                            onQuantityIncrease(item.id);
                          }}
                          className="btn bth-sm btn-outline-dark p-0 m-1"
                        >
                          <i className="fa-solid fa-plus"></i>
                        </button>
                      </p>

                      <p className="mb-0 text-dark fw-bold">
                        Subtotal: ₹{" "}
                        {Number(item.price * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => removeFromCart(item)}
                    >
                      Remove
                    </button>
                  </article>
                ))}
              </div>
              <div className="d-flex justify-content-between">
                <h3>Total :</h3>
                <span className="text-success fw-bold">₹{totalPrice} </span>
              </div>
            </div>
            <div className="col-lg-5 ">
              <div
                className="card  m-4 my-2"
                style={{
                  backgroundColor: "#fff",
                  width: "100%",
                  maxWidth: "800px",
                  height: "400px",
                }}
              >
                <h2
                  className="fw-bold text-center text-white py-3"
                  style={{ backgroundColor: "#040a45" }}
                >
                  Order Summary
                </h2>
                <span className="fw-400 m-3 ">
                  Price Item(s) {cartItems.length}:{"            "}
                  <span className="fw-bold">₹{totalPrice}</span>
                </span>
                <span className="fw-400 m-3">
                  GST (3%): ₹
                  {gst.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>

                <span className="fw-400 m-3">Platform fee : ₹ 10</span>
                <label className="fw-400 m-3" htmlFor="address">
                  Shipping Address :
                </label>
                <textarea
                  id="address"
                  name="shippingAddress"
                  className="form-control"
                  style={{ width: "90%", marginLeft: "12px" }}
                  placeholder="Enter your shipping Address along with Pincode"
                  value={shippingAddress}
                  onChange={(e) => {
                    setShipingAddress(e.target.value);
                  }}
                />
              </div>
              <div
                className="d-flex justify-content-around py-3 my-4 align-items-center w-100 "
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "6PX",
                  position: "relative",
                  left: "22px",
                }}
              >
                <h5 className="fw-bold text-success f">
                  ₹
                  {totalCost.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </h5>
                <button
                  className="btn btn-warning rounded-2"
                  onClick={onClickPlaceOrder}
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
};

export default Cart;
