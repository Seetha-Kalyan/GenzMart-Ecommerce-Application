import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { ProductService } from "./Service";

const ProductDetails = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, addToCart } = useCart();
  const [isImageOpen, setIsImageOpen] = useState(false);
  const [product, setProduct] = useState(
    Number(location.state?.product?.id) === Number(productId)
      ? location.state.product
      : null,
  );
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    document.title = "Product Details - GenZ-Mart";

    if (product) return;

    ProductService.getProducts()
      .then((response) => {
        const foundProduct = ProductService.getProductById(
          response.data,
          productId,
        );

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError("Product not found.");
        }
      })
      .catch((requestError) => {
        console.error("Unable to load product details:", requestError);
        setError("Unable to load this product. Please try again later.");
      });
  }, [product, productId]);

  const isProductInCart = Boolean(
    product && cartItems.some((item) => Number(item.id) === Number(product.id)),
  );

  const handleCartAction = () => {
    if (isProductInCart) {
      navigate("/cart");
      return;
    }

    addToCart(product);
    setCartMessage("Added to cart.");
  };

  if (error) {
    return <p className="container my-4 alert alert-warning">{error}</p>;
  }

  if (!product) {
    return <p className="container my-4">Loading product details...</p>;
  }

  return (
    <main className="container my-5">
      <section className="card shadow-sm border-0 p-2">
        <button
          type="button"
          className="btn btn-link me-auto p-2"
          onClick={() => navigate(-1)}
          style={{ textDecoration: "none", backgroundColor: "#b2e3e6" }}
        >
          🔙
        </button>
        <div className="row g-0 align-items-center">
          <div className="col-md-5 p-4 text-center">
            <img
              src={product.image}
              alt={product.productName}
              className="img-fluid"
              onClick={() => setIsImageOpen(true)}
              style={{
                maxHeight: "360px",
                objectFit: "contain",
                cursor: "zoom-in",
              }}
            />
          </div>
          <div className="col-md-7 p-4 p-lg-5">
            <h1 className="h2 fw-bold">{product.productName}</h1>
            <p className="text-muted">{product.description}</p>
            <p className="fs-3 fw-bold text-success">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </p>
            <p>
              <span className="text-warning" aria-label="Rating">
                {"★".repeat(Math.round(product.rating || 0))}
              </span>{" "}
              <span className="text-muted">
                {product.rating ?? "No rating"} / 5
              </span>
            </p>
            <p>
              <strong>Brand:</strong>{" "}
              {product.brand?.brandName ??
                product.brand?.brandname ??
                "Unknown"}
            </p>
            <p>
              <strong>Category:</strong>{" "}
              {product.category?.categoryName ??
                product.category?.categoryname ??
                "Uncategorized"}
            </p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <button
                type="button"
                className={`btn ${
                  isProductInCart ? "btn-success" : "btn-outline-success"
                }`}
                onClick={handleCartAction}
              >
                {isProductInCart ? "Go to Cart" : "Add to Cart"}
              </button>
            </div>
            {cartMessage && (
              <p className="text-success mt-3 mb-0" role="status">
                {cartMessage}
              </p>
            )}
          </div>
        </div>
      </section>
      {isImageOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.productName} image`}
          onClick={() => setIsImageOpen(false)}
          style={{
            zIndex: 1055,
            padding: "1rem",
            backgroundColor: "rgba(0, 0, 0, 0.8)",
          }}
        >
          <button
            type="button"
            className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3"
            aria-label="Close enlarged image"
            onClick={() => setIsImageOpen(false)}
            style={{ width: "42px", height: "42px", fontSize: "1.25rem" }}
          >
            &times;
          </button>
          <img
            src={product.image}
            alt={product.productName}
            className="img-fluid rounded"
            onClick={(event) => event.stopPropagation()}
            style={{
              maxWidth: "min(90vw, 1000px)",
              maxHeight: "85vh",
              objectFit: "contain",
            }}
          />
        </div>
      )}
    </main>
  );
};

export default ProductDetails;
