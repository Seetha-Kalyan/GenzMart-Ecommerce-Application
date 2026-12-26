import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../components/UserContext";
import { UserService } from "../components/Service";

const EditUser = () => {
  const { user, dispatch } = useContext(UserContext);
  const navigate = useNavigate();
  const profile = user.currentUserProfile;
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    country: "",
    phoneNumber: "",
    receiveNewsLetters: false,
  });
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!profile) return;

    setForm({
      fullName: profile.fullName ?? "",
      email: profile.email ?? "",
      dateOfBirth: profile.dateOfBirth ?? "",
      gender: profile.gender ?? "",
      country: profile.country ?? "",
      phoneNumber: profile.phoneNumber ?? "",
      receiveNewsLetters: Boolean(profile.receiveNewsLetters),
    });
  }, [profile]);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaveError("");
    setIsSaving(true);

    const userRequest = {
      id: user.currentUserId,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      dateOfBirth: form.dateOfBirth,
      gender: form.gender,
      country: form.country.trim(),
      phoneNumber: form.phoneNumber.trim(),
      receiveNewsLetters: form.receiveNewsLetters,
    };

    try {
      const response = await UserService.updateUser(userRequest);
      const updatedProfile = {
        ...userRequest,
        ...response.data,
      };

      dispatch({ type: "update-profile", payload: updatedProfile });
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Unable to update user profile:", error);
      setSaveError("Unable to update your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!profile) {
    return (
      <main className="container mt-4">
        <p className="alert alert-warning" role="alert">
          Please log in to edit your profile.
        </p>
        <Link className="btn btn-primary" to="/login">
          Go to login
        </Link>
      </main>
    );
  }

  return (
    <main className="container my-4">
      <div className="card col-lg-8 mx-auto p-4">
        <h1 className="h3 mb-4">Edit Profile</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              className="form-control"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="dateOfBirth" className="form-label">
              Date of birth
            </label>
            <input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              className="form-control"
              value={form.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <fieldset className="mb-3">
            <legend className="form-label">Gender</legend>
            {["male", "female"].map((gender) => (
              <div className="form-check form-check-inline" key={gender}>
                <input
                  id={`gender-${gender}`}
                  name="gender"
                  type="radio"
                  className="form-check-input"
                  value={gender}
                  checked={form.gender === gender}
                  onChange={handleChange}
                  required
                />
                <label
                  htmlFor={`gender-${gender}`}
                  className="form-check-label text-capitalize"
                >
                  {gender}
                </label>
              </div>
            ))}
          </fieldset>

          <div className="mb-3">
            <label htmlFor="country" className="form-label">
              Country
            </label>
            <input
              id="country"
              name="country"
              className="form-control"
              value={form.country}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="phoneNumber" className="form-label">
              Phone number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              className="form-control"
              value={form.phoneNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-check mb-4">
            <input
              id="receiveNewsLetters"
              name="receiveNewsLetters"
              type="checkbox"
              className="form-check-input"
              checked={form.receiveNewsLetters}
              onChange={handleChange}
            />
            <label htmlFor="receiveNewsLetters" className="form-check-label">
              Receive newsletters
            </label>
          </div>

          {saveError && (
            <p className="alert alert-danger" role="alert">
              {saveError}
            </p>
          )}

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/")}
              disabled={isSaving}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default EditUser;
