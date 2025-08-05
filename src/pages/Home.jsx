import { Link } from "react-router-dom";
import Header from "../components/Header";
import CharutoCard from "../components/CharutoCard";
import Ranking from "../components/Ranking";
import SorteioCard from "../components/SorteioCard";

import edicaoReal from "../assets/edicaoReal.jpg";
import charuto from "../assets/charuto.jpg";


export default function Home() {
  return (
    <>
      <Ranking />
      <Header />

      <section>
  <SorteioCard />
</section>

<section className="section">
  <h2>Sobre Nós</h2>
  <p>
   Mais do que um charuto. Uma experiência única.
A Perostino Gois nasceu com um propósito singular: homenagear um único smoker, Gilson Gois — um verdadeiro apreciador da tradição cubana e da arte de degustar charutos com elegância.

Cada unidade carrega o espírito de exclusividade, o refinamento dos melhores blends e o respeito à cultura do fumo premium. Ao adquirir um Perostino Gois, você não está comprando apenas um charuto — você está entrando em um universo de sabor, tradição e sofisticação.

Este não é um produto de massa. É uma homenagem. Um ritual. Um tributo a quem entende que fumar um charuto é mais do que um hábito — é um momento de celebração pessoal.

Sinta o aroma. Prove a história. Viva a experiência Perostino Gois.
  </p>
</section>

      <section className="section">
        <h2>confira nossos produtos</h2>
        <div className="charutos">
          {/* Card do charuto com botão */}
          <CharutoCard
            titulo="Edição exclusiva"
            descricao="Perostino Real apenas 500 unidades"
            imagem={edicaoReal}
            link="/comprar"
          />

          {/* Galeria como botão clicável */}
          <Link to="/galeria" className="galeria-link">
            <div className="galeria">
              <h3>Merecido, Jamais Dado ou Vendido.</h3>
              <img src={charuto} alt="Charuto Perostino Gois" />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
