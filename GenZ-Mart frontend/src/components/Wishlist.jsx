import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Product from "./Product";
import { useWishlist } from "./WishListContext";
import { ProductService } from "./Service";

function Wishlist() {
  const { wishlist } = useWishlist();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await ProductService.getProducts();
        setProducts(response.data);
      } catch (err) {
        setError("Unable to load products. Check your JSON Server.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const wishlistProducts = products.filter((product) =>
    wishlist.includes(String(product.id)),
  );

  if (loading) {
    return <div className="container py-5">Loading wishlist...</div>;
  }

  if (error) {
    return <div className="container py-5 text-danger">{error}</div>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">
        <i className="fa fa-heart text-danger me-2"></i>
        My Wishlist
      </h2>

      <p className="text-muted">{wishlistProducts.length} saved item(s)</p>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-5">
          <i className="fa fa-heart-o display-1 text-secondary"></i>
          <h4 className="mt-3">Your wishlist is empty</h4>
          <p className="text-muted">
            Add your favourite products from the Store.
          </p>
          <Link to="/store" className="btn btn-dark">
            Explore Store
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistProducts.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <Product product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
