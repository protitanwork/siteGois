import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Comprar from "./pages/Comprar";
import Galeria from "./pages/Galeria";
import Admin from "./pages/Admin";
import Painel from "./pages/Painel";
import Sorteio from "./pages/Sorteio"; 
import "./styles/index.css";
import LoginAdmin from "./pages/LoginAdmin";
import PainelSorteio from "./pages/PainelSorteio";

const isAutenticado = sessionStorage.getItem("auth")==="true";


export default function App() {
  return (
    <>
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/comprar" element={<Comprar />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/admin" element={isAutenticado ? <Admin /> : <LoginAdmin />} />
        <Route path="/painel" element={<Painel />} />
        <Route path="/sorteio" element={<Sorteio />} />
        <Route path="/painel-sorteio" element={<PainelSorteio />} />


      </Routes>

      <footer style={{ textAlign: "center", padding: "20px", color: "#fff" }}>
        <Link to="/painel" style={{ color: "#aaa", fontSize: "0.8rem" }}>
          Painel de Pedidos (admin)
        </Link>
      </footer>
    </>
  );
}

     
  
