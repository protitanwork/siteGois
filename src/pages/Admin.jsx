import { useState } from "react";
import axios from "axios";
import "../styles/admin.css";

export default function Admin() {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [pagamento, setPagamento] = useState("PIX");
  const [pais, setPais] = useState("BR");
  const [mensagem, setMensagem] = useState("");

  const adicionarPedido = async () => {
    try {
      const pedido = { nome, quantidade, pagamento, pais };
      const response = await axios.post("http://localhost:5000/adicionar-manual", pedido);
      setMensagem(response.data.mensagem);
      setNome("");
      setQuantidade(1);
      setPagamento("PIX");
      setPais("BR");
    } catch (error) {
      console.error("Erro ao adicionar pedido:", error);
      setMensagem("Erro ao adicionar pedido.");
    }
  };

  return (
    <div className="admin-container">
      <h2>Adicionar Comprador Manualmente</h2>

      <input
        type="text"
        placeholder="Nome do comprador"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantidade"
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />

      <select value={pagamento} onChange={(e) => setPagamento(e.target.value)}>
        <option value="PIX">Pagamento direto (PIX)</option>
        <option value="Phantom">Criptomoeda (Phantom)</option>
        <option value="PayPal">PayPal</option>
        <option value="Bitcoin">Bitcoin</option>
        <option value="USDT">USDT</option>
        <option value="Solana">Solana</option>
      </select>

      <select value={pais} onChange={(e) => setPais(e.target.value)}>
        <option value="BR">Brasil 🇧🇷</option>
        <option value="PT">Portugal 🇵🇹</option>
        <option value="US">Estados Unidos 🇺🇸</option>
        <option value="CN">China 🇨🇳</option>
        <option value="ES">Espanha 🇪🇸</option>
        <option value="FR">França 🇫🇷</option>
        <option value="DE">Alemanha 🇩🇪</option>
        <option value="IT">Itália 🇮🇹</option>
        <option value="AR">Argentina 🇦🇷</option>
        <option value="MX">México 🇲🇽</option>
        <option value="JP">Japão 🇯🇵</option>
        <option value="CH">Suíça 🇨🇭</option>
      </select>

      <button onClick={adicionarPedido}>Adicionar</button>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
