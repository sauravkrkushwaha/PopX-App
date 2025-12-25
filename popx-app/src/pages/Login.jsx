import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await loginUser({ email, password });
    if (!res.token) {
      alert(res.message);
      return;
    }
    localStorage.setItem("token", res.token);
    nav("/account");
  };

  return (
    <div className="page">
      <h1>Signin to your PopX account</h1>

      <label>Email Address</label>
      <input onChange={e => setEmail(e.target.value)} />

      <label>Password</label>
      <input type="password" onChange={e => setPassword(e.target.value)} />

      <button className="btn primary" onClick={submit}>Login</button>
    </div>
  );
}
