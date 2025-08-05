import { useState } from "react";
import "../styles/comprar.css";

export default function Comprar() {
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const dados = {
      nome: form.nome.value,
      quantidade: Number(form.quantidade.value),
      endereco: form.endereco.value,
      documento: form.documento.value,
      pais: form.pais.value,
      comprovante: form.comprovante.value,
    };

    try {
      const resposta = await fetch("http://localhost:5000/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });

      if (resposta.ok) {
        setMensagem("✅ Pedido enviado com sucesso!");
        form.reset();
      } else {
        setMensagem("❌ Erro ao enviar pedido.");
      }
    } catch (erro) {
      console.error("Erro:", erro);
      setMensagem("❌ Falha ao conectar com o servidor.");
    }
  };

  return (
    <div className="comprar-page">
      <h2>Comprar Charuto</h2>
      <form onSubmit={handleSubmit} className="formulario-compra">
        <label>Nome completo:
          <input type="text" name="nome" required />
        </label>

        <label>Quantidade:
          <input type="number" name="quantidade" min="1" required />
        </label>

        <label>Endereço completo:
          <textarea name="endereco" required></textarea>
        </label>

        <label>Documento (passaporte, etc):
          <input type="text" name="documento" required />
        </label>

        <label>País de residência:
          <select name="pais" required>
            <option value="">Selecione</option>
            <option value="br">🇧🇷 Brasil</option>
            <option value="pt">🇵🇹 Portugal</option>
            <option value="us">🇺🇸 Estados Unidos</option>
            <option value="es">🇪🇸 Espanha</option>
            <option value="fr">🇫🇷 França</option>
            <option value="de">🇩🇪 Alemanha</option>
          </select>
        </label>

        <label>Comprovante de pagamento (link ou código):
          <input type="text" name="comprovante" required />
        </label>

        <button type="submit">Enviar Pedido</button>
      </form>

      {mensagem && <p className="mensagem">{mensagem}</p>}
    </div>
  );
}
