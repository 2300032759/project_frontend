import React from "react";
import { Link } from "react-router-dom";
import "../app.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to My Banking System</h1>
        <p>Manage your accounts, view transactions, and transfer funds easily.</p>
        <div className="home-buttons">
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/signup" className="btn btn-secondary">Signup</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;

