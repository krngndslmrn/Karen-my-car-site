import React, { useState } from "react";
import "../..//App.css";

export default function Order() {
  const [form, setForm] = useState({ firstname: "", lastname: "", address: "", model: "" });

  const submit = (e) => {
    e.preventDefault();
    // For demo just show the values
    alert(`Order submitted:\n${form.firstname} ${form.lastname}\n${form.address}\nModel: ${form.model}`);
    setForm({ firstname: "", lastname: "", address: "", model: "" });
  };

  return (
    <div className="order-page">
      <h2>Order Page</h2>
      <form className="order-form" onSubmit={submit}>
        <input placeholder="First name" value={form.firstname} onChange={(e) => setForm({...form, firstname: e.target.value})} required />
        <input placeholder="Last name" value={form.lastname} onChange={(e) => setForm({...form, lastname: e.target.value})} required />
        <input placeholder="Address" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} required />
        <input placeholder="Car model (e.g. Honda Civic)" value={form.model} onChange={(e) => setForm({...form, model: e.target.value})} required />
        <button className="btn" type="submit">Place Order</button>
      </form>
    </div>
  );
}
