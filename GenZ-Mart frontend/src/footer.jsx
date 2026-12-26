import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-top border-info border-opacity-50 text-white site-footer">
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-md-5">
            <h2 className="h5 fw-bold">GenZ Mart</h2>
            <p className="mb-0 text-white-50">
              Shop smart. Live better. Discover trending products and everyday
              finds in one place.
            </p>
          </div>
          <div className="col-6 col-md-3">
            <h3 className="h6 fw-bold">Explore</h3>
            <ul className="list-unstyled mb-0">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/store" className="footer-link">
                  Shop all
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="footer-link">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <h3 className="h6 fw-bold">Your account</h3>
            <ul className="list-unstyled mb-0">
              <li>
                <Link to="/cart" className="footer-link">
                  Shopping cart
                </Link>
              </li>
              <li>
                <Link to="/login" className="footer-link">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/register" className="footer-link">
                  Create an account
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-top border-light border-opacity-25 mt-4 pt-3 d-flex flex-column flex-sm-row justify-content-between gap-2 small text-white-50">
          <span>© {new Date().getFullYear()} GenZ Mart</span>
          <span>Shop smart. Live better.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
