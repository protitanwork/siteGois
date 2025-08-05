import { useEffect, useState } from "react";
import axios from "axios";

export default function Ranking() {
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    async function buscarRanking() {
      try {
        const response = await axios.get("http://localhost:5000/api/pedidos");
        const pedidos = response.data;

        const agrupado = pedidos.reduce((acc, pedido) => {
          const chave = pedido.nome + pedido.pais;
          if (!acc[chave]) {
            acc[chave] = {
              nome: pedido.nome,
              pais: pedido.pais,
              quantidade: 0,
            };
          }
          acc[chave].quantidade += pedido.quantidade;
          return acc;
        }, {});

        const ordenado = Object.values(agrupado).sort(
          (a, b) => b.quantidade - a.quantidade
        );

        setRanking(ordenado);
      } catch (error) {
        console.error("Erro ao buscar ranking:", error);
      }
    }

    buscarRanking();
  }, []);

  
const getFlagEmoji = (countryCode) => {
  try {
    const code = countryCode.trim().toUpperCase().slice(0, 2);
    if (code.length !== 2) return "";
    return String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65));
  } catch {
    return "";
  }
};


  return (
    <div className="ranking">
      <h2>Ranking de Compradores</h2>
      <ul>
        {ranking.map((p, i) => (
          <li key={i}>
            {getFlagEmoji(p.pais)} {p.nome} — {p.quantidade} unidades
          </li>
        ))}
      </ul>
    </div>
  );
}
