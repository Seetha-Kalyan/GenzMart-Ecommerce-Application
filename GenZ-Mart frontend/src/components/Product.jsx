import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "./WishListContext";
import { useCart } from "./CartContext";

const Product = (props) => {
  const { product, onCartClick } = props;
  const [isImageOpen, setIsImageOpen] = useState(false);
  const navigate = useNavigate();

  const { cartItems } = useCart();

  // Get wishlist functions from WishlistContext
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Check whether this product is already wishlisted
  const saved = isWishlisted(product.id);

  const openProductDetails = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  // const handleCardKeyDown = (event) => {
  //   if (
  //     event.target === event.currentTarget &&
  //     (event.key === "Enter" || event.key === " ")
  //   ) {
  //     event.preventDefault();
  //     openProductDetails();
  //   }
  // };

  const isInCart = cartItems.some(
    (item) => Number(item.id) === Number(product.id),
  );

  const handleCartClick = (event) => {
    event.stopPropagation();

    if (isInCart) {
      navigate("/cart");
      return;
    }

    onCartClick(product);
  };

  return (
    <>
      <div className="col-lg-6">
        <div
          className="card card-body my-2"
          onClick={openProductDetails}
          // onKeyDown={handleCardKeyDown}
          tabIndex={0}
          aria-label={`Open ${product.productName} details`}
          style={{
            width: "500px",
            height: "450px",
            border: "2px solid black",
            cursor: "pointer",
          }}
        >
          <div className="p-1">
            <img
              src={product.image}
              alt={product.productName}
              className="img-fluid rounded-2"
              onClick={(event) => {
                event.stopPropagation();
                setIsImageOpen(true);
              }}
              style={{
                width: "200px",
                height: "150px",
                border: "2px solid gold",
                cursor: "zoom-in",
              }}
            />
          </div>

          <h6 className="fw-bold">{product.productName}</h6>
          <p
            className="fw-600"
            style={{ fontStyle: "italic", fontFamily: "Roboto" }}
          >
            {product.description}
          </p>

          <p className="fw-600">Price: ₹{Number(product.price).toFixed(2)}</p>

          <div>
            {[...Array(Math.floor(product.rating)).keys()].map((n) => (
              <i key={`filled-${n}`} className="fa fa-star text-warning"></i>
            ))}

            {[...Array(5 - Math.floor(product.rating)).keys()].map((n) => (
              <i
                key={`empty-${n}`}
                className="fa-regular fa-star text-warning"
              ></i>
            ))}
          </div>
          <span className="fw-bold">#{product.brand.brandName}</span>
          {"   "}
          <span className="fw-bold">#{product.category.categoryName}</span>

          <div className="d-flex justify-content-between align-items-center gap-2 py-2">
            {product.isOrdered ? (
              <h5 className="text-primary">Added to Cart</h5>
            ) : (
              <button
                type="button"
                className={`btn ${
                  isInCart ? "btn-success" : "btn-outline-success"
                }`}
                onClick={handleCartClick}
              >
                {isInCart ? "Go to Cart" : "Add to Cart"}
              </button>
            )}

            {/* Wishlist button */}
            <button
              type="button"
              className="btn border-0 bg-transparent p-0"
              aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              title={saved ? "Remove from wishlist" : "Add to wishlist"}
              onClick={(event) => {
                event.stopPropagation();
                toggleWishlist(product.id);
              }}
            >
              <i
                className={`fa fa-heart ${
                  saved ? "text-danger" : "text-secondary"
                }`}
              ></i>
            </button>
          </div>
        </div>
      </div>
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
    </>
  );
};

export default Product;
