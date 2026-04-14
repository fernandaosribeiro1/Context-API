"use client";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

export default function BarraNavegacao() {
  const context = useContext(AuthContext);
  if (!context) return null;

  return (
    <nav style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center",
      padding: "1rem 2rem", 
      background: "#161616", 
      border: "1px solid #222",
      color: "#fff",
      borderRadius: "12px",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)"
    }}>
      <h2 style={{ margin: 0, fontSize: "1.1rem", letterSpacing: "1px", color: "#61dafb" }}>
        AUTH<span style={{ color: "#fff" }}>FLOW</span>
      </h2>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ color: "#888", fontSize: "0.9rem" }}>Olá,</span>
        <span style={{ 
          fontWeight: "600", 
          fontSize: "0.9rem",
          color: context.estaLogado ? "#4caf50" : "#f39c12" 
        }}>
          {context.usuario || "Visitante"}
        </span>
      </div>
    </nav>
  );
}