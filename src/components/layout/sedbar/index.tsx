"use client";

type SedbarProps = {
  isOpen: boolean;
};

export default function Sedbar({ isOpen }: SedbarProps) {
  return (
    <aside
      className="sedbar"
      style={{
        width: isOpen ? "200px" : "0px",
        overflow: "hidden",
        transition: "width 0.3s ease",
      }}
    >
      <div
        style={{
          opacity: isOpen ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        SIDEBAR
      </div>
    </aside>
  );
}
