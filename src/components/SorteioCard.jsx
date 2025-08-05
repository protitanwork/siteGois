import { Link } from "react-router-dom";
import kitImg from "../assets/kitRobusto.png";

export default function SorteioCard() {
  return (
    <div className="sorteio-float">
      <h3>🎁 Sorteio Kit Robusto</h3>
      <img src={kitImg} alt="Kit Robusto" />
      <p>Participe do sorteio exclusivo e concorra ao nosso kit premium de charutos artesanais.</p>

      <Link to="/sorteio" className="btn sorteio-btn">Participar agora</Link>

     
    </div>
  );
}
