import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/api";

export default function Account() {
  const nav = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      nav("/login");
      return;
    }

    getProfile().then(data => {
      if (data.message) {
        localStorage.removeItem("token");
        nav("/login");
      } else {
        setUser(data);
      }
    });
  }, []);

  if (!user) return <p className="page">Loading...</p>;

  return (
    <div className="page">
      <h1 className="title">Account Settings</h1>

      <div className="profile">
        <img src="https://i.pravatar.cc/100" alt="user" />
        <div>
          <strong>{user.fullName}</strong>
          <p>{user.email}</p>
        </div>
      </div>

      <p className="desc">
        Company: {user.company || "N/A"} <br />
        Agency: {user.isAgency ? "Yes" : "No"}
      </p>

      {/* LOGOUT BUTTON */}
      <button className="btn light" onClick={() => {
        localStorage.removeItem("token");
        nav("/login");
      }}>
        Logout
      </button>
    </div>
  );
}
