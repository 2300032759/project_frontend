import React, { useState } from "react";
import { Link } from "react-router-dom";   
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";  // Ensure your CSS is linked

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
  };

  return (
    <div className="login-page-container d-flex flex-column min-vh-100">
      {/* Main content */}
      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          {/* Left side image */}
          <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-light">
            <img
              src="/loginpageimage.jpg"
              alt="Banking illustration"
              className="img-fluid p-4"
            />
          </div>

          {/* Right side login form */}
          <div className="col-md-6 d-flex align-items-center justify-content-center">
            <div className="card shadow p-4 w-75">
              <h2 className="text-center mb-4">Login</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
              </form>

              <div className="text-center mt-3">
                <p>
                  Don't have an account?{" "}
                  <Link to="/signup">Signup here</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
