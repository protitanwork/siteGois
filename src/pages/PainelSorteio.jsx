import { useEffect, useState } from "react";

export default function PainelSorteio() {
  const [participantes, setParticipantes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/participantes")
      .then((res) => res.json())
      .then((data) => setParticipantes(data.reverse())) // mostra os últimos primeiro
      .catch((err) => console.error("Erro ao buscar participantes:", err));
  }, []);

  return (
    <div style={{ padding: "40px", color: "#f2e9dc" }}>
      <h2>📋 Participantes do Sorteio</h2>
      {participantes.length === 0 ? (
        <p>Nenhuma inscrição ainda.</p>
      ) : (
        <table style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Número</th>
              <th style={thStyle}>Nome</th>
              <th style={thStyle}>Telefone</th>
              <th style={thStyle}>Data</th>
              <th style={thStyle}>Comprovante</th>
            </tr>
          </thead>
          <tbody>
            {participantes.map((p) => (
              <tr key={p.numero_sorteio}>
                <td style={tdStyle}>{String(p.numero_sorteio).padStart(3, "0")}</td>
                <td style={tdStyle}>{p.nome}</td>
                <td style={tdStyle}>{p.telefone}</td>
                <td style={tdStyle}>{new Date(p.data).toLocaleString()}</td>
                <td style={tdStyle}>
                  <a
                    href={`http://localhost:5000/${p.comprovante}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#a8d0e6" }}
                  >
                    Ver comprovante
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const thStyle = {
  borderBottom: "1px solid #555",
  padding: "10px",
  textAlign: "left",
};

const tdStyle = {
  padding: "8px 10px",
  borderBottom: "1px solid #333",
};
