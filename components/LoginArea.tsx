"use client";

import { useContext, useState } from "react";
import { AuthContext } from "@/context/AuthContext";

export default function LoginArea() {
  const context = useContext(AuthContext);
  const [nomeInput, setNomeInput] = useState("");

  if (!context) return null;
  const { estaLogado, login, logout } = context;

  const cardStyle: React.CSSProperties = {
    background: "#161616",
    padding: "2.5rem",
    borderRadius: "16px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
    textAlign: "center",
    maxWidth: "400px",
    margin: "0 auto",
    border: "1px solid #222"
  };

  const buttonStyle = (isOut: boolean): React.CSSProperties => ({
    padding: "12px 24px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1rem",
    backgroundColor: isOut ? "#331111" : "#007acc",
    color: isOut ? "#ff8888" : "white",
    transition: "all 0.2s",
    width: "100%",
    marginTop: "10px"
  });

  if (estaLogado) {
    return (
      <div style={cardStyle}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>👤</div>
        <h3 style={{ color: "#fff", margin: "0 0 0.5rem 0" }}>Painel de Controle</h3>
        <p style={{ color: "#888", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
          Sessão ativa como <b>{context.usuario}</b>
        </p>
        <button onClick={logout} style={buttonStyle(true)}>Encerrar Sessão</button>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <h3 style={{ color: "#fff", marginBottom: "1.5rem", fontSize: "1.2rem" }}>Acessar Conta</h3>
      <input 
        type="text" 
        placeholder="Nome de usuário" 
        value={nomeInput}
        onChange={(e) => setNomeInput(e.target.value)}
        style={{ 
          width: "100%", 
          padding: "14px", 
          marginBottom: "1rem", 
          borderRadius: "8px", 
          border: "1px solid #333", 
          background: "#0a0a0a", 
          color: "#fff",
          outline: "none",
          boxSizing: "border-box"
        }}
      />
      <button 
        onClick={() => login(nomeInput)} 
        style={buttonStyle(false)}
      >
        Entrar no Sistema
      </button>
    </div>
  );
}