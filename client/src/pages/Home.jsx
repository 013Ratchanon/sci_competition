import React from "react";

const Home = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(120deg, #d3d3d3 0%, #757575 100%)",
      }}
    >
      <div
        style={{
          background: "#222",
          padding: "2.5rem 2rem",
          borderRadius: "1.5rem",
          boxShadow: "0 8px 32px rgba(44,62,80,0.25)",
          width: "100%",
          maxWidth: 500,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 800,
            color: "#bdbdbd",
            marginBottom: "1rem",
            letterSpacing: "1px",
          }}
        >
          🧑‍🔬 SCI Competition 🏆
        </h1>
        <p
          style={{ fontSize: "1.2rem", color: "#e0e0e0", marginBottom: "2rem" }}
        >
          👋 ยินดีต้อนรับสู่ระบบการแข่งขันวิทยาศาสตร์
          <br />
          สมัครสมาชิก เข้าสู่ระบบ และติดตามกิจกรรมล่าสุดได้ที่นี่! 🚀
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <a
            href="/login"
            style={{
              padding: ".75rem 2rem",
              borderRadius: ".5rem",
              background: "#444",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px rgba(44,62,80,0.20)",
              transition: "background .2s",
            }}
          >
            🔑 เข้าสู่ระบบ
          </a>
          <a
            href="/register"
            style={{
              padding: ".75rem 2rem",
              borderRadius: ".5rem",
              background: "#757575",
              color: "#fff",
              fontWeight: 600,
              fontSize: "1.1rem",
              textDecoration: "none",
              boxShadow: "0 2px 8px rgba(44,62,80,0.20)",
              transition: "background .2s",
            }}
          >
            📝 สมัครสมาชิก
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
