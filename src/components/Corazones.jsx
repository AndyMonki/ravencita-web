import { useEffect } from "react";

function Corazones() {
  useEffect(() => {
    const container = document.querySelector('.app-container');

    const crearCorazon = () => {
      const corazon = document.createElement("img");
      corazon.src = "/corazon.png";
      corazon.classList.add("corazon");

      // Posición y velocidad aleatoria
      corazon.style.left = Math.random() * 100 + "vw";
      corazon.style.animationDuration = (3 + Math.random() * 4) + "s";

      container.appendChild(corazon);

      // Eliminar después
      setTimeout(() => corazon.remove(), 7000);
    };

    const interval = setInterval(crearCorazon, 450);

    return () => clearInterval(interval);
  }, []);

  return null; 
}

export default Corazones;
