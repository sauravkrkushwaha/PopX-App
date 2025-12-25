import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: false,
  });

  const submit = async () => {
    const res = await registerUser(form);
    if (!res.message?.includes("success")) {
      alert(res.message);
      return;
    }
    nav("/login");
  };

  return (
    <div className="page">
      <h1>Create your PopX account</h1>

      <label>Full Name*</label>
      <input onChange={e => setForm({ ...form, fullName: e.target.value })} />

      <label>Phone number*</label>
      <input onChange={e => setForm({ ...form, phone: e.target.value })} />

      <label>Email address*</label>
      <input onChange={e => setForm({ ...form, email: e.target.value })} />

      <label>Password*</label>
      <input type="password" onChange={e => setForm({ ...form, password: e.target.value })} />

      <label>Company name</label>
      <input onChange={e => setForm({ ...form, company: e.target.value })} />

      <p className="radio-title">Are you an Agency?*</p>
      <div className="radio-group">
        <label>
          <input type="radio" name="agency" onChange={() => setForm({ ...form, isAgency: true })} /> Yes
        </label>
        <label>
          <input type="radio" name="agency" onChange={() => setForm({ ...form, isAgency: false })} /> No
        </label>
      </div>

      <button className="btn primary" onClick={submit}>Create Account</button>
    </div>
  );
}
