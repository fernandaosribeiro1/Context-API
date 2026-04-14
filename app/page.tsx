"use client";

import { AuthProvider } from "@/context/AuthContext";
import BarraNavegacao from "@/components/BarraNavegacao";
import LoginArea from "@/components/LoginArea";

export default function Home() {
  return (
    <AuthProvider>
      <div style={{ 
        minHeight: "100vh", 
        backgroundColor: "#0a0a0a", // Um pouco mais escuro para destacar o card
        color: "#fff",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        padding: "40px 20px"
      }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <BarraNavegacao />
          
          <div style={{ marginTop: "10vh" }}>
            <LoginArea />
          </div>
        </div>
      </div>
    </AuthProvider>
  );
}