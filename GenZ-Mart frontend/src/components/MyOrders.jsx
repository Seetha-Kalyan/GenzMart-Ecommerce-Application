import { useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OrderService } from "./Service";
import { UserContext } from "./UserContext";

const formatPrice = (amount) =>
  Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });

const getOrderItems = (order) => {
  if (Array.isArray(order.items)) return order.items;
  if (Array.isArray(order.orderItems)) return order.orderItems;
  if (order.product || order.productName || order.productId) return [order];
  return [];
};

const getProductDetails = (item) => {
  const product =
    item.product && typeof item.product === "object" ? item.product : {};

  return {
    name:
      product.productName ??
      product.productname ??
      item.productName ??
      (item.productId ? `Product #${item.productId}` : "Product"),
    quantity: item.quantity ?? 1,
    price: product.price ?? item.price,
    image: product.image ?? item.image,
  };
};

const MyOrders = () => {
  const { user } = useContext(UserContext);
  const userId = user.currentUserId;
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const loadOrders = useCallback(async () => {
    if (userId == null) {
      setOrders([]);
      setLoadError("Please log in to view your order history.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError("");

    try {
      const response = await OrderService.getOrdersByUserId(userId);
      if (!Array.isArray(response.data)) {
        throw new Error("The orders response was not a list.");
      }
      //console.log(response.data);

      setOrders(response.data);
    } catch (error) {
      console.error("Unable to load order history:", error);
      setLoadError("Unable to load your order history. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    document.title = "My Orders - GenZMart";
    loadOrders();
  }, [loadOrders]);

  return (
    <main className="container my-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h3 mb-0">
          <i className="fa-solid fa-clock-rotate-left me-2"></i>
          Order History
        </h1>
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={loadOrders}
          disabled={isLoading || userId == null}
        >
          <i className="fa fa-refresh me-2"></i>
          Refresh
        </button>
      </div>

      {isLoading && <p role="status">Loading your order history...</p>}

      {!isLoading && loadError && (
        <div className="alert alert-danger" role="alert">
          <p className="mb-2">{loadError}</p>
          {userId == null ? (
            <Link to="/login" className="alert-link">
              Go to login
            </Link>
          ) : (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={loadOrders}
            >
              Try again
            </button>
          )}
        </div>
      )}

      {!isLoading && !loadError && orders.length === 0 && (
        <div className="alert alert-info" role="status">
          You have no placed orders yet.
          <Link to="/store" className="alert-link ms-2">
            Browse the store
          </Link>
        </div>
      )}

      {!isLoading &&
        !loadError &&
        orders.map((order, index) => {
          const items = getOrderItems(order);
          const calculatedTotal = items.reduce((total, item) => {
            const details = getProductDetails(item);
            return (
              total + Number(details.price ?? 0) * Number(details.quantity)
            );
          }, 0);
          const total =
            order.totalAmount ??
            order.grandTotal ??
            order.total ??
            calculatedTotal;
          const orderDate =
            order.orderDate ?? order.placedAt ?? order.createdAt;

          return (
            <article className="card shadow-sm mb-3" key={order.id ?? index}>
              <div className="card-header d-flex flex-wrap justify-content-between gap-2">
                <strong>
                  Order {order.id != null ? `#${order.id}` : `#${index + 1}`}
                </strong>
                {orderDate && (
                  <time dateTime={orderDate}>
                    {new Date(orderDate).toLocaleDateString()}
                  </time>
                )}
              </div>
              <div className="card-body">
                {items.map((item, itemIndex) => {
                  const product = getProductDetails(item);
                  return (
                    <div
                      className="d-flex align-items-center gap-3 py-2"
                      key={item.id ?? item.productId ?? itemIndex}
                    >
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="rounded"
                          style={{
                            width: "72px",
                            height: "72px",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <div className="flex-grow-1">
                        <h2 className="h6 mb-1">{product.name}</h2>
                        <span className="text-muted">
                          Quantity: {product.quantity}
                        </span>
                      </div>
                      {product.price != null && (
                        <span>{formatPrice(product.price)}</span>
                      )}
                    </div>
                  );
                })}
                {order.shippingAddress && (
                  <p className="mb-1 mt-2">
                    <strong>Shipping to:</strong> {order.shippingAddress}
                  </p>
                )}
                {order.paymentStatus && (
                  <p className="mb-1">
                    <strong>Payment status:</strong> {order.paymentStatus}
                  </p>
                )}
                <p className="mb-0 mt-2 fw-bold">
                  Order total: {formatPrice(total)}
                </p>
              </div>
            </article>
          );
        })}
    </main>
  );
};

export default MyOrders;
