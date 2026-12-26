import { useEffect, useState, useContext, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import shoppingicon from "../asserts/shoppingIcon.png";
import onlineMarketing from "../asserts/Online-Marketing-Icon.png";
import onlineShopping from "../asserts/online-shopping.png";
import cartIcon from "../asserts/cart-Icon.png";
import eye from "../asserts/eyeicon.png";
import { UserContext } from "../components/UserContext";
import api from "../../api";

const Login = () => {
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  let myemail = useRef();

  const userContext = useContext(UserContext);

  const location = useLocation();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const icons = [shoppingicon, onlineMarketing, onlineShopping, cartIcon];

  const [dirty, setDirty] = useState({
    email: false,
    password: false,
  });

  // 1. Validate the login form
  const loginValidation = () => {
    const errorsData = {
      email: [],
      password: [],
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!login.email.trim()) {
      errorsData.email.push("Email must not be empty");
    } else if (!emailRegex.test(login.email.trim())) {
      errorsData.email.push("Email must be in proper format");
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,15}$/;

    if (!login.password) {
      errorsData.password.push("Password can't be blank");
    } else if (!passwordRegex.test(login.password)) {
      errorsData.password.push(
        "Password must be 6 to 15 characters long with at least one uppercase letter, one lowercase letter and one digit",
      );
    }

    return errorsData;
  };
  const errors = loginValidation();

  useEffect(() => {
    document.title = "Login-GenZMart";
    myemail.current?.focus();
  }, []);

  // 3. Handle input changes
  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  // 4. Check whether all fields are valid
  const isValid = (errorsData) => {
    for (let control in errorsData) {
      if (errorsData[control].length > 0) {
        return false;
      }
    }

    return true;
  };

  // 5. Submit the login form
  const submitLogin = async (e) => {
    e.preventDefault();

    const dirtyData = {
      email: true,
      password: true,
    };

    setDirty(dirtyData);

    // Use the current validation result, not old state
    const errorsData = loginValidation();

    if (!isValid(errorsData)) {
      setLoginMessage("Login invalid. Please check your details.");
      setMessageType("danger");
      return;
    }

    const credentials = {
      email: login.email.trim(),
      password: login.password,
    };

    try {
      const res = await api.post("/login", credentials);
      const loggedInUser = res.data;

      setLoginMessage(
        <span className="text-success">Login Successful.....</span>,
      );

      userContext.dispatch({
        type: "login",
        payload: {
          currentUserId: loggedInUser.id,
          currentUserName: loggedInUser.fullName,
          currentUserRole: loggedInUser.role,
          currentUserProfile: {
            id: loggedInUser.id,
            fullName: loggedInUser.fullName ?? "",
            email: loggedInUser.email ?? "",
            dateOfBirth: loggedInUser.dateOfBirth ?? "",
            gender: loggedInUser.gender ?? "",
            country: loggedInUser.country ?? "",
            phoneNumber: loggedInUser.phoneNumber ?? "",
            receiveNewsLetters: Boolean(loggedInUser.receiveNewsLetters),
          },
        },
      });

      const role = loggedInUser.role?.toUpperCase();

      if (role === "ADMIN") {
        navigate("/products", { replace: true });
      } else if (role === "CUSTOMER") {
        if (location.state?.checkout) {
          navigate("/payment", {
            state: location.state.checkout,
            replace: true,
          });
        } else {
          navigate(location.state?.from ?? "/", { replace: true });
        }
      } else {
        setLoginMessage(`Unsupported account role: ${loggedInUser.role}`);
        setMessageType("danger");
      }
      // if (loggedInUser.role === "admin") {
      //   navigate("/products", { replace: true });
      // } else if (loggedInUser.role === "user") {
      // Keep your existing regular-user redirect logic here.

      // Navigate after successful login
      // const redirectInfo = location.state;

      // if (redirectInfo?.from === "/store" && redirectInfo.productId) {
      //   try {
      //     await axios.post("http://localhost:5000/orders", {
      //       userId: Number(currentUser.id), // Use your actual logged-in user's ID
      //       productId: Number(redirectInfo.productId),
      //       quantity: 1,
      //       isPaymentCompleted: false,
      //     });

      //     navigate("/store", {
      //       state: { cartAdded: true },
      //       replace: true,
      //     });
      //   } catch (error) {
      //     console.error("Unable to add product to cart:", error);
      //     navigate("/store", { replace: true });
      //   }
      //   } else if {
      //     navigate("/", { replace: true });
      //   }
      // } else {
      //   setLoginMessage("Login failed. Invalid credentials.");
      //   setMessageType("danger");
      // }
    } catch (error) {
      console.error("Login request failed:", error);

      setLoginMessage("Unable to connect to the server. Please try again.");
      setMessageType("danger");
    }
  };

  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-lg-7 col-md-9 col-12 mx-auto card-shadow">
            <div className="row d-flex gap-3">
              <div
                className="col-lg-4 text-center mr-2 rounded-2"
                style={{ backgroundColor: "#5ad2c6" }}
              >
                <h5 className="p-2" style={{ color: "#03142b" }}>
                  Login to GenZ-Mart
                </h5>

                <span>Shop Smart. Live Better</span>

                <div className="d-flex justify-content-around align-items-center flex-wrap gap-2">
                  {icons.map((icon, index) => (
                    <img
                      key={index}
                      src={icon}
                      alt={`Shopping illustration ${index + 1}`}
                      className="img-fluid mt-3"
                      style={{
                        maxWidth: "80px",
                        height: "auto",
                        borderRadius: "40px",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="col-lg-7 bg-white p-0">
                <h3 className="fs-3 text-center">
                  Login here for best experience
                </h3>

                <form onSubmit={submitLogin}>
                  {/* Email field */}
                  <div className="row align-items-center p-2 mb-2 ml-2">
                    <label className="col-sm-4 fw-3" htmlFor="emailId">
                      Email:
                    </label>

                    <div className="col-sm-12">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        id="emailId"
                        placeholder="Enter your Email"
                        value={login.email}
                        onChange={handleChange}
                        onBlur={() =>
                          setDirty((current) => ({
                            ...current,
                            email: true,
                          }))
                        }
                        ref={myemail}
                      />

                      {dirty.email &&
                        errors.email.map((error, index) => (
                          <div key={index} className="text-danger small">
                            {error}
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Password field */}
                  <div className="row align-items-center p-2 mb-2">
                    <label className="col-sm-4 fw-3" htmlFor="pwd">
                      Password:
                    </label>

                    <div className="input-group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        id="pwd"
                        className="form-control"
                        placeholder="Enter your password"
                        value={login.password}
                        onChange={handleChange}
                        onBlur={() =>
                          setDirty((current) => ({
                            ...current,
                            password: true,
                          }))
                        }
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary border-left-0"
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          "👁️"
                        ) : (
                          <img
                            src={eye}
                            alt="Show password"
                            style={{
                              maxWidth: "20px",
                              height: "auto",
                            }}
                          />
                        )}
                      </button>
                    </div>

                    {dirty.password &&
                      errors.password.map((error, index) => (
                        <div key={index} className="text-danger small">
                          {error}
                        </div>
                      ))}

                    <div className="text-end mb-3">
                      <Link
                        to="/forgotpassword"
                        className="text-info text-decoration-none"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  </div>

                  {/* Login message */}
                  {loginMessage && (
                    <div className={`alert alert-${messageType}`} role="alert">
                      {loginMessage}
                    </div>
                  )}

                  {/* Submit button */}
                  <div className="d-flex flex-row justify-content-between">
                    <button type="submit" className="log-btn">
                      Login
                    </button>

                    <span className="mt-3">
                      New User?{" "}
                      <Link
                        to="/register"
                        className="text-danger text-decoration-none"
                      >
                        Create Account
                      </Link>
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
