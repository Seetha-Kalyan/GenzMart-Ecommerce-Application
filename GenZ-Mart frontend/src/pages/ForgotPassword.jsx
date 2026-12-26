import React, { useState } from "react";
import api from "../../api";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleForgotPassword = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      await api.post("/forgotpassword", { email: email.trim() });
      setMessage(
        "If an account exists for that email, you’ll receive a password-reset link.",
      );
    } catch {
      setMessage("Unable to process your request right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container flex-grow-1 d-flex align-items-center justify-content-center py-5">
      <section
        className="card p-4 shadow-sm w-100"
        style={{ maxWidth: "500px" }}
      >
        <Link
          to="/login"
          style={{ textDecoration: "none", marginBottom: "15px" }}
        >
          <i className="fa-solid fa-left-long"></i>Back to Login
        </Link>
        <h1 className="h3 fw-bold mb-4 text-center">Forgot Password</h1>

        <form onSubmit={handleForgotPassword}>
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control form-input"
            placeholder="Enter your registered email..."
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <div className="d-flex justify-content-center mt-3">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>

        {message && (
          <p className="mt-3 mb-0 text-center" role="status">
            {message}
          </p>
        )}
      </section>
    </main>
  );
};

export default ForgotPassword;
