import React, { useState, useEffect } from 'react';

const ContadorClics: React.FC = () => {
  const [clics, setClics] = useState<number>(() => {
    // Inicializar desde localStorage o 0 si no existe
    const guardado = localStorage.getItem('contadorClics');
    return guardado ? parseInt(guardado, 10) : 0;
  });

  useEffect(() => {
    // Guardar en localStorage cada vez que cambia el contador
    localStorage.setItem('contadorClics', clics.toString());
  }, [clics]);

  const incrementarClics = () => {
    setClics(prevClics => prevClics + 1);
  };

  return (
    <div className="container mx-auto p-4 text-center">
      <h1 className="text-2xl font-bold mb-4">Contador de Clics</h1>
      <div className="bg-gray-100 p-6 rounded-lg shadow-md inline-block">
        <p className="text-xl mb-4">Clics: {clics}</p>
        <button 
          onClick={incrementarClics}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
        >
          Hacer Clic
        </button>
      </div>
      <p className="mt-4 text-gray-600">
        El contador se guarda automáticamente entre recargas
      </p>
    </div>
  );
};

export default ContadorClics;
