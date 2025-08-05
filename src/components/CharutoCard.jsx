import { Link } from "react-router-dom";
import "../styles/index.css";

export default function CharutoCard({ titulo, descricao, imagem, link }) {
  return (
    <div className="charuto-card">
      <div className="charuto-topo">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <img src={imagem} alt = {titulo}className="charuto-imagem"/>
      </div>
      <Link to={link} className="charuto-botao">Adquira o seu</Link>
    </div>
  );
}
