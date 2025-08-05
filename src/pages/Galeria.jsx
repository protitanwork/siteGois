import casaPlantacao from "../assets/casaPlantacao.jpg";
import plantacao from "../assets/plantacao.jpg";
import plantacao1 from "../assets/plantacao1.jpg";
import plantacao2 from "../assets/plantacao2.jpg";
import trabalhadores from "../assets/trabalhadores.jpg";

export default function Galeria() {
  const imagens = [
    { src: casaPlantacao, alt: "Casa na Plantação" },
    { src: plantacao, alt: "Plantação 1" },
    { src: plantacao1, alt: "Plantação 2" },
    { src: plantacao2, alt: "Plantação 3" },
    { src: trabalhadores, alt: "Trabalhadores" },
  ];

  return (
    <div className="section">
      <h2>Galeria de Origem</h2>
      <p>Conheça o ambiente onde nascem nossos charutos artesanais:</p>
      <div className="galeria-grid">
        {imagens.map((img, index) => (
          <img
            key={index}
            src={img.src}
            alt={img.alt}
            className="galeria-img"
          />
        ))}
      </div>
    </div>
  );
}
