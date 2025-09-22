import React from "react";
import { useAuthContext } from "../context/AuthContext";
import Userprofile from "./Userprofile";
const NavBar = () => {
  const { user } = useAuthContext();
  // const hasAdminAccess =
  //   user?.roles?.includes("ROLES_ADMIN") ||
  //   user?.roles?.includes("ROLES_MODERATOR");
  const menuItem = [
    {
      name: "🆕 New!",
      url: "/add",
    },
    {
      name: "🔍 Search",
      url: "/",
    },
    {
      name: "ℹ️ About Us",
      url: "/",
    },
  ];
  return (
    <nav
      style={{
        background: "linear-gradient(90deg, #232526 0%, #414345 100%)",
        boxShadow: "0 2px 8px rgba(44,62,80,0.10)",
        padding: "0.5rem 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
        minHeight: "64px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "100vw",
          padding: "0 2rem",
          boxSizing: "border-box",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            fontSize: "2rem",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "2px",
            textDecoration: "none",
            padding: "0.5rem 0",
          }}
        >
          🚀 SCI COM
        </a>
        {/* Menu */}
        <ul
          style={{
            display: "flex",
            gap: "1.5rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
            flex: 1,
            justifyContent: "flex-start",
          }}
        >
          {menuItem.map((item, i) => (
            <li key={i}>
              <a
                href={item.url}
                style={{
                  color: "#bdbdbd",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  textDecoration: "none",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  transition: "background .2s, color .2s",
                  display: "inline-block",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "#616161";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#bdbdbd";
                }}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        {/* User/Profile/Buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            justifyContent: "flex-end",
            minWidth: "250px",
          }}
        >
          {user ? (
            <Userprofile />
          ) : (
            <>
              <a
                href="/Register"
                style={{
                  padding: "0.5rem 1.2rem",
                  borderRadius: "0.5rem",
                  background: "#616161",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  border: "none",
                  boxShadow: "0 2px 8px rgba(44,62,80,0.10)",
                  transition: "background .2s",
                }}
              >
                📝 Register
              </a>
              <a
                href="/Login"
                style={{
                  padding: "0.5rem 1.2rem",
                  borderRadius: "0.5rem",
                  background: "#444",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  border: "none",
                  boxShadow: "0 2px 8px rgba(44,62,80,0.10)",
                  transition: "background .2s",
                }}
              >
                🔑 Login
              </a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
