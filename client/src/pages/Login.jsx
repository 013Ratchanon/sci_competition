import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import AuthService from "../services/auth.services.js";
import { useNavigate } from "react-router";
import { useAuthContext } from "../context/AuthContext";

const Login = () => {
  const [logInData, setLogInData] = useState({
    email: "",
    password: "",
  });

  const { login, user } = useAuthContext();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogInData({ ...logInData, [name]: value });
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const currentUser = await AuthService.login(
        logInData.email,
        logInData.password
      );

      if (currentUser.status === 200) {
        Swal.fire({
          title: "User Login Successfully",
          text: currentUser?.data?.message,
          icon: "success",
        }).then(() => {
          login(currentUser.data);
          navigate("/");
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Login Failed",
        text: error?.response?.data?.message || "Something went wrong.",
        icon: "error",
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #bdbdbd 0%, #616161 100%)",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "2.5rem 2rem",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px rgba(44,62,80,0.15)",
          width: "100%",
          maxWidth: 400,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#185a9d",
            fontWeight: 700,
          }}
        >
          🔑 เข้าสู่ระบบ
        </h2>
        <form>
          <div style={{ marginBottom: "1rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: ".5rem",
                color: "#333",
                fontWeight: 500,
              }}
            >
              👤 อีเมลผู้ใช้
            </label>
            <input
              type="text"
              name="email"
              placeholder="Email"
              value={logInData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: ".75rem",
                borderRadius: ".5rem",
                border: "1px solid #444",
                fontSize: "1rem",
                background: "#333",
                color: "#fff",
              }}
            />
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: ".5rem",
                color: "#333",
                fontWeight: 500,
              }}
            >
              🔒 รหัสผ่าน
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={logInData.password}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: ".75rem",
                borderRadius: ".5rem",
                border: "1px solid #444",
                fontSize: "1rem",
                background: "#333",
                color: "#fff",
              }}
            />
          </div>
          <button
            onClick={handleSubmit} // ใส่ onClick ที่นี่เลย
            type="submit"
            style={{
              width: "100%",
              padding: ".75rem",
              borderRadius: ".5rem",
              background: "#616161",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
              border: "none",
              boxShadow: "0 2px 8px rgba(44,62,80,0.10)",
              cursor: "pointer",
              transition: "background .2s",
            }}
          >
            🚀 เข้าสู่ระบบ
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
