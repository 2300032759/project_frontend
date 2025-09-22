import { useState } from "react";
import axios from "axios";

function TransferFunds() {
  const [form, setForm] = useState({
    fromAccount: "",
    toAccount: "",
    amount: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9091/api/transfer", form);
      setMessage("Transfer successful ✅");
    } catch (error) {
      setMessage("Transfer failed ❌");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2>Transfer Funds</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>From Account</label>
          <input
            type="text"
            name="fromAccount"
            className="form-control"
            value={form.fromAccount}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>To Account</label>
          <input
            type="text"
            name="toAccount"
            className="form-control"
            value={form.toAccount}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            className="form-control"
            value={form.amount}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-warning w-100">
          Transfer
        </button>
      </form>
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}

export default TransferFunds;
