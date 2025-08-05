
import { useState } from "react";
import kitImg from "../assets/kitRobusto.png";

export default function Sorteio() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [comprovante, setComprovante] = useState(null);
  const [enviado, setEnviado] = useState(false);
  const [numeroSorteio, setNumeroSorteio] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("telefone", telefone);
    formData.append("comprovante", comprovante);

    try {
      const response = await fetch("http://localhost:5000/api/participantes", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.sucesso) {
        setNumeroSorteio(data.numero);
        setEnviado(true);
      } else {
        alert("Erro ao enviar participação.");
      }
    } catch (error) {
      alert("Erro na conexão com o servidor.");
    }
  };

  return (
    <div className="sorteio">
      <h2>🎁 Sorteio Kit Robusto</h2>
      <img src={kitImg} alt="Kit Robusto" className="sorteio-img" />

      <p><strong>🪙 Valor da participação:</strong> 10 euros</p>
      <p><strong>📌 Instruções:</strong> Envie seu nome, telefone e o comprovante de pagamento abaixo.</p>

      {!enviado ? (
         <>
        <form onSubmit={handleSubmit} className="sorteio-form">
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Telefone com DDI"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />
          <input
            type="file"
            onChange={(e) => setComprovante(e.target.files[0])}
            required
          />
          <button type="submit" className="btn">Confirmar participação</button>
        </form>

        <section className="section">
  <h2 style={{ color: "#f2e9dc" }}>Pagamento via Revolut</h2>
  <p style={{ color: "#f2e9dc" }}>
    Escaneie o QR code abaixo com seu app da Revolut para pagar os 10 euros e garantir sua participação.
  </p>
  <img
    src="/assets/revolut.jpg"
    alt="QR code Revolut"
    style={{ maxWidth: "300px", borderRadius: "12px", marginTop: "10px", boxShadow: "0 0 12px rgba(0,0,0,0.6)" }}
  />
  
</section>
</>
      ) : (
        <div>
          <p>✅ Participação registrada com sucesso!</p>
          <p>🎫 Seu número no sorteio é: <strong>{String(numeroSorteio).padStart(3, "0")}</strong></p>

          <a
            href={`https://wa.me/351912345678?text=Confirmo%20minha%20participação%20no%20sorteio%20do%20Kit%20Robusto.%20Meu%20número%20é%20${String(numeroSorteio).padStart(3, "0")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Falar com Suporte (WhatsApp)
          </a>
        </div>
      )}
    </div>
  );
}
