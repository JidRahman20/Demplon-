"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Sedbar from "@/components/layout/Sedbar";

export default function Home() {
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div style={{ display: "flex", height: "100vh", flexDirection: "column" }}>
      {/* Navbar utama di atas */}
      <Navbar toggleSidebar={toggleSidebar} />

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar tetap di samping */}
        <Sedbar isOpen={isOpen} />

        {/* Area konten yang ikut bergeser */}
        <main
          style={{
            flex: 1,
            transition: "margin-left 0.3s ease",
            marginLeft: isOpen ? "0px" : "-180px", // efek dorong
            padding: "20px",
          }}
        >
          {/* Navbar tambahan di dalam konten */}
          <Navbar />
          <Navbar />

          <h1>DASHBOARD</h1>
          <p>Overview</p>
        </main>
      </div>
    </div>
  );
}
