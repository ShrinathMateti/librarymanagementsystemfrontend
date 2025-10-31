import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig"; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Handle admin login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Firebase sign-in
      await signInWithEmailAndPassword(auth, email, password);

      // Restrict access to admin email only
      if (email !== "admin@gmail.com") {
        setError("Access denied! Only admin can log in.");
        return;
      }

      alert("Login successful!");
      window.location.href = "/dashboard"; // Redirect after login
    } catch (err) {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row w-75 shadow rounded overflow-hidden bg-white">
        {/* Left Side Image */}
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src="https://img.freepik.com/free-photo/young-hispanic-man-student-using-computer-studying-library-university_839833-19130.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Library"
            className="img-fluid h-100 w-100 object-fit-cover"
          />
        </div>

        {/* Right Side Login Form */}
        <div className="col-md-6 d-flex flex-column justify-content-center p-4">
          <div className="text-center mb-4">
            <i className="bi bi-journal-bookmark-fill text-primary fs-1"></i>
            <h3 className="fw-bold mt-2">Library Management System</h3>
            <p className="text-muted small">Admin Login Portal</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Admin Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span className="input-group-text bg-white">
                  <i className="bi bi-eye-slash"></i>
                </span>
              </div>
            </div>

            {error && (
              <p className="text-danger small mb-3 text-center">{error}</p>
            )}

            <button type="submit" className="btn btn-primary w-100">
              <i className="bi bi-box-arrow-in-right me-2"></i>Login as Admin
            </button>
          </form>

          <p className="text-center mt-4 mb-0 small text-muted">
            Access restricted to administrators only.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
