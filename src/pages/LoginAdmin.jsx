import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginAdmin() {
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    const senhaCorreta = import.meta.env.VITE_ADMIN_PASSWORD;

    if (senha === senhaCorreta) {
      sessionStorage.setItem("auth", "true");
      window.location.reload();
      navigate("/admin");
    } else {
      alert("Senha incorreta.");
    }
  }

  return (
    <div style={{ padding: "40px", textAlign: "center", color: "#fff" }}>
      <h2>Área Restrita</h2>
      <form onSubmit={handleLogin}>
        <input
          type="password"
          placeholder="Digite a senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          style={{ padding: "10px", fontSize: "1rem" }}
        />
        <br /><br />
        <button type="submit" style={{ padding: "10px 20px" }}>Entrar</button>
      </form>
    </div>
  );
}