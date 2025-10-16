"use client";

type NavbarProps = {
  toggleSidebar?: () => void; // opsional biar bisa dipanggil lebih dari satu
};

export default function Navbar({ toggleSidebar }: NavbarProps) {
  return (
    <header className="navbar">
      {toggleSidebar && (
        <button
          onClick={toggleSidebar}
          className="menu-btn"
          style={{
            position: "absolute",
            left: "10px",
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "22px",
            cursor: "pointer",
          }}
        >
          ☰
        </button>
      )}
      DEMPLON DASHBOARD
    </header>
  );
}
