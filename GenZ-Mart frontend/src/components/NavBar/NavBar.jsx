import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import genzIcon from "../NavBar/Icon-GenZ.png";
import { UserContext } from "../UserContext";
import api from "../../../api";

const NavBar = ({ search, setSearch }) => {
  const navigate = useNavigate();

  const userContext = useContext(UserContext);
  const isLoggedIn = userContext.user.isLoggedIn;
  const role = userContext.user.currentUserRole?.toUpperCase();
  const isCustomer = role === "CUSTOMER";
  const isAdmin = role === "ADMIN";

  const onLogout = () => {
    userContext.dispatch({
      type: "logout",
    });
    navigate("/");
    return api.post("/logout");
  };
  return (
    <>
      <nav className="navbar navbar-expand text-white bg-1 py-0">
        <div className="container-fluid d-flex align-items-center ">
          <NavLink className="navbar-brand mb-0" to="/">
            <img
              src={genzIcon}
              alt="projectIcon"
              style={{
                width: "100px",
                height: "60px",
                borderRadius: "15px",
                marginLeft: "10px",
              }}
            />
          </NavLink>

          <ul className="nav navbar-nav flex-row gap-2 me-auto">
            {isLoggedIn && isCustomer ? (
              <li className="nav-item">
                <NavLink className="nav-link active text-white" to="/">
                  🏡Home
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {isLoggedIn && isCustomer ? (
              <li className="nav-item">
                <NavLink className="nav-link active text-white" to="/store">
                  <i className="fa-brands fa-shopify"></i>Store
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {isLoggedIn && isAdmin ? (
              <li className="nav-item">
                <NavLink className="nav-link active text-white" to="/products">
                  <i className="fa-brands fa-shopify"></i>ProductsList
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {!isLoggedIn ? (
              <li className="nav-item">
                <NavLink className="nav-link text-white " to="/login">
                  🔐Login
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {!isLoggedIn ? (
              <li className="nav-item">
                <NavLink className="nav-link text-white " to="/register">
                  <i className="fa-brands fa-creative-commons-by"></i>Sign Up
                </NavLink>
              </li>
            ) : (
              ""
            )}
          </ul>

          <ul className="nav navbar-nav flex-row gap-3 mx-auto">
            <li>
              <div
                className="input-group bg-white  "
                style={{ width: "450px" }}
              >
                <input
                  type="search"
                  name="search"
                  className="form-control "
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                  }}
                  style={{ height: "45px", fontSize: "16px" }}
                />
                <button className="bg-primary ">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </button>
                {/* <button
                    className="bg-gray rounded-3"
                    onClick={() => {
                      setSearch(" ");
                    }}
                  >
                    <i class="fa-solid fa-circle-xmark"></i>
                  </button> */}
              </div>
            </li>
          </ul>

          <ul className="navbar-nav ms-auto px-2 gap-3">
            {isLoggedIn && isCustomer ? (
              <li className="nav-item">
                <NavLink className="nav-link active text-white" to="/cart">
                  🛒 Cart
                </NavLink>
              </li>
            ) : (
              ""
            )}
            {isLoggedIn && isCustomer ? (
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle text-white"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="fa-solid fa-circle-user"></i>{" "}
                  {userContext.user.currentUserName}
                </button>

                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <NavLink className="dropdown-item" to="/myorders">
                      <i className="fa-light fa-cart-circle-arrow-down"></i>
                      🛒My Orders
                    </NavLink>
                  </li>

                  <li>
                    <NavLink className="dropdown-item" to="/profile/edit">
                      <i className="fa-solid fa-user-pen me-2"></i>
                      Edit Profile
                    </NavLink>
                  </li>

                  <li>
                    <NavLink className="dropdown-item" to="/wishlist">
                      <i className="fa fa-heart text-danger me-2"></i>
                      My Wishlist
                    </NavLink>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <button
                      className="dropdown-item"
                      type="button"
                      onClick={onLogout}
                    >
                      <i className="fa-solid fa-right-from-bracket"></i>Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              ""
            )}
            {isLoggedIn && isAdmin ? (
              <li>
                <button
                  className="dropdown-item"
                  type="button"
                  onClick={onLogout}
                >
                  <i className="fa-solid fa-right-from-bracket"></i>Logout
                </button>
              </li>
            ) : (
              ""
            )}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
