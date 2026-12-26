import React, { useEffect, useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../components/UserContext";
import api from "../../api";
import eye from "../asserts/eyeicon.png";

const Register = () => {
  const [register, setRegister] = useState({
    fullName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    country: "",
    password: "",
    phoneNumber: "",
    receiveNewsLetters: false,
    role: "CUSTOMER",
  });

  const userContext = useContext(UserContext);

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [countries] = useState([
    { id: 1, countryName: "Argentina" },
    { id: 2, countryName: "Australia" },
    { id: 3, countryName: "Brazil" },
    { id: 4, countryName: "Canada" },
    { id: 5, countryName: "China" },
    { id: 6, countryName: "France" },
    { id: 7, countryName: "Germany" },
    { id: 8, countryName: "India" },
    { id: 9, countryName: "Indonesia" },
    { id: 10, countryName: "Italy" },
    { id: 11, countryName: "Japan" },
    { id: 12, countryName: "Mexico" },
    { id: 13, countryName: "Russia" },
    { id: 14, countryName: "Saudi Arabia" },
    { id: 15, countryName: "South Africa" },
    { id: 16, countryName: "South Korea" },
    { id: 17, countryName: "Türkiye" },
    { id: 18, countryName: "United Kingdom" },
    { id: 19, countryName: "United States" },
  ]);

  const [errors, setErrors] = useState({
    fullName: [],
    email: [],
    dateOfBirth: [],
    gender: [],
    country: [],
    password: [],
    phoneNumber: [],
  });

  const [dirty, setDirty] = useState({
    fullName: false,
    email: false,
    dateOfBirth: false,
    gender: false,
    country: false,
    password: false,
    phoneNumber: false,
  });

  const [message, setMessage] = useState("");

  // Validate all form fields
  const validate = () => {
    const errorsData = {
      fullName: [],
      email: [],
      dateOfBirth: [],
      gender: [],
      country: [],
      password: [],
      phoneNumber: [],
    };

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!register.email.trim()) {
      errorsData.email.push("Email can't be blank");
    } else if (!emailRegex.test(register.email)) {
      errorsData.email.push("Email entered must be in email format");
    }

    // Password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,15}$/;

    if (!register.password) {
      errorsData.password.push("Password can't be blank");
    } else if (!passwordRegex.test(register.password)) {
      errorsData.password.push(
        "Password should be 6 to 15 characters long with at least one uppercase letter, one lowercase letter and one digit",
      );
    }

    // Full name validation
    if (!register.fullName.trim()) {
      errorsData.fullName.push("Name can't be blank");
    }

    // Date of birth validation
    if (!register.dateOfBirth) {
      errorsData.dateOfBirth.push("Date of birth is required");
    }

    // Gender validation
    if (!register.gender) {
      errorsData.gender.push("Please select male or female as gender");
    }

    // Country validation
    if (!register.country) {
      errorsData.country.push("Please select a country from the list");
    }

    // Phone number validation
    const phoneNumber = register.phoneNumber.trim();
    const phoneDigits = phoneNumber.replace(/\D/g, "");

    if (!phoneNumber) {
      errorsData.phoneNumber.push("Phone number can't be blank");
    } else if (
      !/^\+?[\d\s()-]+$/.test(phoneNumber) ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      errorsData.phoneNumber.push(
        "Enter a valid phone number with 7 to 15 digits",
      );
    }

    setErrors(errorsData);

    // Return the latest errors immediately
    return errorsData;
  };

  // Validate whenever form data changes
  useEffect(() => {
    document.title = "Create-Account-GenZMart";
    validate();
  }, [register]);

  // Check the newly calculated validation errors
  const isValid = (errorsData) => {
    return Object.values(errorsData).every(
      (fieldErrors) => fieldErrors.length === 0,
    );
  };

  // Handle form submission
  const onCreateAccount = async (e) => {
    e.preventDefault();

    // Mark every field as dirty to show all errors
    setDirty((current) => {
      const dirtyData = {};

      Object.keys(current).forEach((control) => {
        dirtyData[control] = true;
      });

      return dirtyData;
    });

    // Validate and check the latest result
    const hasErrors = validate();

    if (!isValid(hasErrors)) {
      return;
    }

    try {
      const res = await api.post("/saveUser", register);

      if ((res.status == 201) | 200) {
        setMessage(
          <span className="text-success">
            Account created Successfully.....
          </span>,
        );
      }

      navigate("/login");

      // if (res.status >= 200 && res.status < 300) {
      //   const user = res.data;
      //   userContext.dispatch({
      //     type: "login",
      //     payload: {
      //       isLoggedIn: true,
      //       currentUserId: user.id,
      //       currentUserName: user.fullName,
      //       currentUserRole: user.role,
      //       currentUserProfile: {
      //         id: user.id,
      //         fullName: user.fullName ?? "",
      //         email: user.email ?? "",
      //         dateOfBirth: user.dateOfBirth ?? "",
      //         gender: user.gender ?? "",
      //         country: user.country ?? "",
      //         phoneNumber: user.phoneNumber ?? "",
      //         receiveNewsLetters: Boolean(user.receiveNewsLetters),
      //       },
      //     },
      //   });

      //   setMessage(
      //     <span className="text-success">Account Created Successfully!</span>,
      //   );

      //   navigate("/");
      // }

      // Optional: clear the form after successful registration
      // setRegister({
      //   fullname: "",
      //   email: "",
      //   dateOfBirth: "",
      //   gender: "",
      //   country: "",
      //   password: "",
      //   receiveNewsLetters: false,
      // });

      // setDirty({
      //   fullname: false,
      //   email: false,
      //   dateOfBirth: false,
      //   gender: false,
      //   country: false,
      //   password: false,
      //   receiveNewsLetters: false,
      // });
    } catch (error) {
      setMessage(
        <span className="text-danger">
          Failed to create account. Please try again.
        </span>,
      );

      console.error("Registration error:", error);
    }
  };

  // Handle text, date, select and radio inputs
  const handleChange = (e) => {
    setRegister({
      ...register,

      [e.target.name]: e.target.value,
    });
  };

  // Mark a field as visited when the user leaves it
  const blurHandler = (e) => {
    const name = e.target.name;

    setDirty((current) => ({
      ...current,
      [name]: true,
    }));
  };

  return (
    <>
      <div className="container">
        <div className="row">
          <div
            className="col-lg-5 col-md-7 mx-auto rounded-2"
            style={{
              backgroundColor: "white",
              boxShadow: "0px 2px 4px 6px rgba(143, 206, 168, 0.79)",
              marginTop: "10px",
            }}
          >
            <h2 className="text-center text-danger">Create User Account ✨</h2>

            <hr />

            <p>Join GenZ-Mart and discover a better way to shop.</p>

            <form onSubmit={onCreateAccount}>
              <div className="row p-2 m-3">
                {/* Full Name */}
                <div className="row align-items-center mb-3">
                  <label htmlFor="fullname" className="col-md-4 col-form-label">
                    Full Name:
                  </label>

                  <div className="col-md-8">
                    <input
                      type="text"
                      name="fullName"
                      id="fullname"
                      className="form-control"
                      value={register.fullName}
                      onChange={handleChange}
                    />

                    <div className="text-danger">
                      {dirty.fullName &&
                        errors.fullName.length > 0 &&
                        errors.fullName[0]}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="row align-items-center mb-3">
                  <label htmlFor="email" className="col-md-4 col-form-label">
                    Email:
                  </label>

                  <div className="col-md-8">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="form-control"
                      value={register.email}
                      onChange={handleChange}
                      onBlur={blurHandler}
                    />

                    <div className="text-danger">
                      {dirty.email &&
                        errors.email.length > 0 &&
                        errors.email[0]}
                    </div>
                  </div>
                </div>

                {/* Date of Birth */}
                <div className="row align-items-center mb-3">
                  <label htmlFor="dob" className="col-md-4 col-form-label">
                    Date-Of-Birth:
                  </label>

                  <div className="col-md-8">
                    <input
                      type="date"
                      name="dateOfBirth"
                      id="dob"
                      className="form-control"
                      value={register.dateOfBirth}
                      onChange={handleChange}
                      onBlur={blurHandler}
                    />

                    <div className="text-danger">
                      {dirty.dateOfBirth &&
                        errors.dateOfBirth.length > 0 &&
                        errors.dateOfBirth[0]}
                    </div>
                  </div>
                </div>

                {/* Gender */}
                <div className="row align-items-center mb-3">
                  <span className="col-md-4">Gender:</span>

                  <div className="col-md-8">
                    <div className="form-check">
                      <input
                        type="radio"
                        name="gender"
                        id="genderMale"
                        value="male"
                        className="form-check-input"
                        checked={register.gender === "male"}
                        onChange={handleChange}
                        onBlur={blurHandler}
                      />

                      <label className="form-check-label" htmlFor="genderMale">
                        Male
                      </label>
                    </div>

                    <div className="form-check">
                      <input
                        type="radio"
                        name="gender"
                        id="genderFemale"
                        value="female"
                        className="form-check-input"
                        checked={register.gender === "female"}
                        onChange={handleChange}
                        onBlur={blurHandler}
                      />

                      <label
                        className="form-check-label"
                        htmlFor="genderFemale"
                      >
                        Female
                      </label>
                    </div>

                    <div className="text-danger">
                      {dirty.gender &&
                        errors.gender.length > 0 &&
                        errors.gender[0]}
                    </div>
                  </div>
                </div>

                {/* Country */}
                <div className="row align-items-center mb-3">
                  <label htmlFor="country" className="col-md-4 col-form-label">
                    Country:
                  </label>

                  <div className="col-md-8">
                    <select
                      name="country"
                      id="country"
                      className="form-select"
                      value={register.country}
                      onChange={handleChange}
                      onBlur={blurHandler}
                    >
                      <option value="" disabled>
                        Select a country
                      </option>

                      {countries.map((country) => (
                        <option key={country.id} value={country.countryName}>
                          {country.countryName}
                        </option>
                      ))}
                    </select>

                    <div className="text-danger">
                      {dirty.country &&
                        errors.country.length > 0 &&
                        errors.country[0]}
                    </div>
                  </div>
                </div>

                {/* Phone Number */}
                <div className="row align-items-center mb-3">
                  <label
                    htmlFor="phoneNumber"
                    className="col-md-4 col-form-label"
                  >
                    Phone Number:
                  </label>

                  <div className="col-md-8">
                    <input
                      type="tel"
                      name="phoneNumber"
                      id="phoneNumber"
                      className="form-control"
                      value={register.phoneNumber}
                      onChange={handleChange}
                      onBlur={blurHandler}
                    />

                    <div className="text-danger">
                      {dirty.phoneNumber &&
                        errors.phoneNumber.length > 0 &&
                        errors.phoneNumber[0]}
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="row align-items-center mb-3">
                  <label htmlFor="pwd" className="col-md-4 col-form-label">
                    Password:
                  </label>

                  <div className="col-md-8">
                    <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      id="pwd"
                      className="form-control"
                      value={register.password}
                      onChange={handleChange}
                      onBlur={blurHandler}
                    />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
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
                            alt=""
                            style={{ maxWidth: "20px", height: "auto" }}
                          />
                        )}
                      </button>
                    </div>

                    <div className="text-danger">
                      {dirty.password &&
                        errors.password.length > 0 &&
                        errors.password[0]}
                    </div>
                  </div>
                </div>

                {/* Newsletter Checkbox */}
                <div className="col-12 mb-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="receiveNewsLetters"
                      id="newsletters"
                      className="form-check-input"
                      checked={register.receiveNewsLetters}
                      onChange={(e) => {
                        setRegister((current) => ({
                          ...current,
                          receiveNewsLetters: e.target.checked,
                        }));

                        setMessage("");
                      }}
                    />

                    <label className="form-check-label" htmlFor="newsletters">
                      Receive newsletters
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit and Login */}
              <div className="d-flex justify-content-around align-items-center flex-wrap gap-2 mb-4">
                <button type="submit" className="btn btn-primary btn-hover">
                  Create Account
                </button>

                <span>
                  Already have an account?{" "}
                  <NavLink to="/login" className="text-decoration-none">
                    Login
                  </NavLink>
                </span>

                <div className="m-1">{message}</div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
