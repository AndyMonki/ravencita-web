import { useState } from "react";
import Abrazo from "./Abrazo";
import "../App.css";

function Inicio() {
  const [mostrarAbrazo, setMostrarAbrazo] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [dijoNo, setDijoNo] = useState(false);

  const handleClickSi = () => {
    setCargando(true);

    setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setMostrarAbrazo(true);
      }, 500);
    }, 5000);
  };

  const handleClickNo = () => {
    setDijoNo(true);
  };

  if (mostrarAbrazo) return <Abrazo />;

  return (
    <div className={`inicio-container ${fadeOut ? 'fade-out' : 'fade-in'}`}>
      <h1 className="titulo">
        {!cargando 
          ? "Hola mor, ¿Quieres un abracito?" 
          : "Yeee, ten en un poco de paciencia bb uwu"}
      </h1>

      {!cargando ? (
        <>
          <img
            src="/mono-preguntando.jpeg"
            alt="Abrazo virtual"
            className="mono-imagen"
          />
          
          <div className="botones-container">
            <button 
              className="boton-si"
              onClick={handleClickSi}
            >
              Shi
            </button>
            
            <button 
              className={`boton-no ${dijoNo ? 'deshabilitado' : ''}`}
              onClick={handleClickNo}
              disabled={dijoNo}
            >
              Ño
            </button>
          </div>

          {dijoNo && (
            <p className="texto-segura">¿Segura mor? :,v</p>
          )}
        </>
      ) : (
        <div className="loading-bar-container">
            <div className="loading-bar"></div>
            <img
                src="/mew.png"
                className="loading-icon"
                alt="cargando"
            />
        </div>
      )}
    </div>
  );
}

export default Inicio;