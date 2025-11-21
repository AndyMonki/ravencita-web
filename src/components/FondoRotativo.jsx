import { useState, useEffect } from 'react';
import '../App.css';

function FondoRotativo() {
  const [fondoActual, setFondoActual] = useState(0);
  
  const fondos = [
    '/ravencita.jpeg',
    '/ravencita2.jpeg',
    '/ravencita3.jpeg',
    '/ravencita4.jpeg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFondoActual((prev) => (prev + 1) % fondos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {fondos.map((fondo, index) => (
        <div
          key={index}
          className={`fondo-imagen ${index === fondoActual ? 'activo' : ''}`}
          style={{ backgroundImage: `url(${fondo})` }}
        />
      ))}
    </>
  );
}

export default FondoRotativo;