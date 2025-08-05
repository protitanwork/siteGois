import { Link } from "react-router-dom";
import videoFundo from "../assets/charuto.mp4";
import "../styles/index.css";

export default function Header() {
  return (
   <header className="hero">
  <video
    className="video-bg"
    src={videoFundo}
    autoPlay
    loop
    muted
    playsInline
  />
  <div className="hero-overlay">
    <h1>Perostino Gois</h1>
    <p>O Charuto da Tradição Artesanal Cubana</p>
    <Link to="/comprar" className="btn">Adquira Perostino Real </Link>
  </div>
</header>
  )
}
