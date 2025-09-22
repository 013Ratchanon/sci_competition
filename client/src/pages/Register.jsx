import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import AuthService from "../services/auth.services.js";
import { useNavigate } from "react-router";
import { useAuthContext } from "../context/AuthContext";

const Register = () => {
  const [userData, setUserData] = useState({
    email: "",
    name: "",
    school: "",
    phone: "",
    password: "",
    // type: "teacher", // ลบออกตามคำขอ
  });

  const { register, user } = useAuthContext();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const currentUser = await AuthService.register(userData); // ส่ง userData ตรงๆ

      if (currentUser.status === 200) {
        Swal.fire({
          title: "User Register Successfully",
          text: currentUser?.data?.message,
          icon: "success",
        }).then(() => {
          register(currentUser.data);
          navigate("/");
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Register Failed",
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
          background: "#222",
          padding: "2.5rem 2rem",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px rgba(44,62,80,0.25)",
          width: "100%",
          maxWidth: 400,
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#bdbdbd",
            fontWeight: 700,
          }}
        >
          📝 สมัครสมาชิกใหม่
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label
              style={{
                display: "block",
                marginBottom: ".5rem",
                color: "#e0e0e0",
                fontWeight: 500,
              }}
            >
              👤 ชื่อผู้ใช้
            </label>
            <input
              type="text"
              name="name"
              placeholder="Username"
              value={userData.name}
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
                color: "#e0e0e0",
                fontWeight: 500,
              }}
            >
              🏫 โรงเรียน
            </label>
            <input
              type="text"
              name="school"
              placeholder="School"
              value={userData.school}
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
                color: "#e0e0e0",
                fontWeight: 500,
              }}
            >
              📞 เบอร์โทรศัพท์
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={userData.phone}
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
                color: "#e0e0e0",
                fontWeight: 500,
              }}
            >
              📧 อีเมล
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={userData.email}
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
                color: "#e0e0e0",
                fontWeight: 500,
              }}
            >
              🔒 รหัสผ่าน
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={userData.password}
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

          {/* ลบส่วนประเภทผู้ใช้ออก */}

          <button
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
              boxShadow: "0 2px 8px rgba(44,62,80,0.20)",
              cursor: "pointer",
              transition: "background .2s",
            }}
          >
            🚀 สมัครสมาชิก
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
