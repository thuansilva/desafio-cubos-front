import "./styles.css";
import React, { useState, useEffect } from "react";
import Header from "../../componentes/header";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // Para redirecionamento após login

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/movie");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_email: email, user_password: password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(`Erro: ${errorData.message || "Falha no login"}`);
        return;
      }

      const data = await response.json();
      console.log("Login bem-sucedido:", data);

      localStorage.setItem("token", data.token);

      navigate("/movie");
    } catch (error) {
      console.error("Erro na comunicação com o backend:", error);
      alert("Erro ao tentar fazer login. Tente novamente mais tarde.");
    }
  };

  return (
    <div
      className="login-page"
      style={{ backgroundImage: "url('/background.png')" }}
      onError={(e) => {
        e.currentTarget.style.backgroundImage = `url('/background.png')`;
      }}
    >
      <div className="background-overlay" />
      <div className="layout-container">
        <Header />
        <main className="main-content">
          <div className="login-form-container">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Nome/E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu nome/E-mail"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="form-input"
                />
              </div>

              <div className="form-actions">
                <Link to="/register" className="forgot-password-link">
                  Criar usuário
                </Link>
                <button type="submit" className="submit-button">
                  Entrar
                </button>
              </div>
            </form>
          </div>
        </main>

        <footer className="footer">
          <div className="container footer-content">
            2025 © Todos os direitos reservados a{" "}
            <span className="footer-highlight">Cubos Movies</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
