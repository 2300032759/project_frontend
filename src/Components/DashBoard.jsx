import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard container mt-5">
      <h2 className="mb-4">Welcome to Your Banking Dashboard</h2>
      <p className="text-muted">Select an option from the menu to continue.</p>

      {/* Account Summary */}
      <div className="account-summary row mt-4">
        <div className="col-md-4">
          <div className="card account-card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Savings Account</h5>
              <p className="card-text">Balance: ₹50,000</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card account-card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Current Account</h5>
              <p className="card-text">Balance: ₹1,20,000</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card account-card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Credit Card</h5>
              <p className="card-text">Outstanding: ₹15,000</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions mt-5">
        <h4>Quick Actions</h4>
        <div className="d-flex gap-3 mt-3">
          <Link to="/transfer-funds" className="btn action-btn transfer">
            Transfer Funds
          </Link>
          <button className="btn action-btn bills">Pay Bills</button>
          <Link to="/transactions" className="btn action-btn view">
            View Transactions
          </Link>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="transactions mt-5">
        <h4>Recent Transactions</h4>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>18-Sep-2025</td>
              <td>ATM Withdrawal</td>
              <td>- ₹5,000</td>
              <td className="text-danger">Completed</td>
            </tr>
            <tr>
              <td>15-Sep-2025</td>
              <td>Salary Credit</td>
              <td>+ ₹75,000</td>
              <td className="text-success">Completed</td>
            </tr>
            <tr>
              <td>12-Sep-2025</td>
              <td>Electricity Bill</td>
              <td>- ₹2,000</td>
              <td className="text-warning">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;


