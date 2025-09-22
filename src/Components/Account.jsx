import { useEffect, useState } from "react";
import axios from "axios";
import "./Account.css";

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:9091/api/accounts")
      .then((res) => {
        setAccounts(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load accounts. Please try again later.");
        setLoading(false);
      });
  }, []);

  const formatCurrency = (amount) => {
    if (isNaN(amount)) return amount;
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };

  return (
    <div className="accounts container mt-5">
      <h2 className="mb-4">Your Accounts</h2>

      {loading && <p className="text-muted">Loading accounts...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && !error && accounts.length === 0 && (
        <p className="text-muted">No accounts found.</p>
      )}

      {!loading && accounts.length > 0 && (
        <table className="table table-bordered shadow-sm">
          <thead className="table-light">
            <tr>
              <th>Account Number</th>
              <th>Type</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.accountNumber}>
                <td>{acc.accountNumber}</td>
                <td>{acc.type}</td>
                <td>{formatCurrency(acc.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Accounts;
