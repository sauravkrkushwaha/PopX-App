import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const nav = useNavigate();

  return (
    <div className="page welcome">
      <div>
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div className="actions">
        <button className="btn primary" onClick={() => nav("/register")}>
          Create Account
        </button>

        <button className="btn light" onClick={() => nav("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
