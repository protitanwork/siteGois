import { useEffect, useState } from "react";
import axios from "axios";

export default function Ranking() {
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    async function buscarRanking() {
      try {
        const response = await axios.get("http://localhost:5000/api/pedidos");
        const pedidos = response.data;

        // Agrupar por comprador e somar quantidades
        const compradores = {};
        pedidos.forEach((pedido) => {
          const chave = pedido.nome.trim().toLowerCase();
          if (!compradores[chave]) {
            compradores[chave] = {
              nome: pedido.nome,
              total: 0,
              pais: pedido.pais || "",
            };
          }
          compradores[chave].total += parseInt(pedido.quantidade || 0);
        });

        // Converter em array e ordenar por total
        const rankingOrdenado = Object.values(compradores).sort(
          (a, b) => b.total - a.total
        );

        setRanking(rankingOrdenado.slice(0, 5)); // Top 5
      } catch (error) {
        console.error("Erro ao buscar ranking:", error);
      }
    }

    buscarRanking();
  }, []);

  // Função para gerar emoji da bandeira a partir do código do país
  const getFlagEmoji = (countryCode) => {
    if (!countryCode) return "";
    const code = countryCode.trim().toUpperCase().slice(0, 2);
    return String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65));
  };

  return (
    <div className="ranking">
      <h4>Ranking de Compradores</h4>
      <ul>
        {ranking.length === 0 ? (
          <li>Nenhum comprador ainda</li>
        ) : (
          ranking.map((item, index) => (
            <li key={index}>
              {getFlagEmoji(item.pais)} {item.nome} — {item.total} unidades
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
