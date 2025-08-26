import React, { useState } from "react";
// import "./styles.css"; // Importando o arquivo CSS
import Header from "../../componentes/header";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("As senhas não conferem!");
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_name: name,
          user_email: email,
          user_password: password,
        }),
      });

      if (!response.ok) {
        // Aqui você pode tratar os erros retornados do backend
        const errorData = await response.json();
        alert(`Erro: ${errorData.message || "Não foi possível cadastrar"} `);
        return;
      }

      const data = await response.json();
      console.log("Sucesso:", data);
      alert("Cadastro realizado com sucesso!");
      // Aqui você pode redirecionar para o login
    } catch (error) {
      console.error("Erro na comunicação com o backend:", error);
      alert("Ocorreu um erro ao tentar cadastrar. Tente novamente mais tarde.");
    }
  };

  return (
    // Container principal que ocupa toda a tela e aplica a imagem de fundo
    <div
      className="login-page"
      style={{ backgroundImage: "url('/background.png')" }}
      onError={(e) => {
        e.currentTarget.style.backgroundImage = `url('/background.png')`;
      }}
    >
      {/* Overlay escuro para melhorar a legibilidade do texto sobre a imagem */}
      <div className="background-overlay" />

      {/* Container para o layout principal (cabeçalho, conteúdo, rodapé) */}
      <div className="layout-container">
        {/* Cabeçalho */}
        <Header />
        {/* Conteúdo Principal (Formulário de Login) */}
        <main className="main-content">
          <div className="login-form-container">
            <form onSubmit={handleSubmit}>
              {/* Campo de Nome */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Digite seu nome"
                  className="form-input"
                />
              </div>

              {/* Campo de E-mail */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu e-mail"
                  className="form-input"
                />
              </div>

              {/* Campo de Senha */}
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

              {/* Campo de Confirmação de Senha */}
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirmação de Senha
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirme sua senha"
                  className="form-input"
                />
              </div>

              {/* Botão de Cadastro */}
              <div className="form-actions">
                <Link to="/" className="forgot-password-link">
                  Voltar para o login
                </Link>
                <button type="submit" className="submit-button">
                  Cadastrar
                </button>
              </div>
            </form>
          </div>
        </main>

        {/* Rodapé */}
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
