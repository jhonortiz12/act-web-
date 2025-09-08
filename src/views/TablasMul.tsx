import React, { useState } from 'react';

const TablasMul: React.FC = () => {
  const [numero, setNumero] = useState<number>(0);
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    const nuevaTabla = Array.from({ length: 10 }, (_, i) => {
      const multiplicador = i + 1;
      return `${numero} x ${multiplicador} = ${numero * multiplicador}`;
    });
    setTabla(nuevaTabla);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Tablas de Multiplicar</h1>
      <div className="flex items-center space-x-4 mb-4">
        <label htmlFor="numero" className="block">Número:</label>
        <input
          id="numero"
          type="number"
          value={numero}
          onChange={(e) => setNumero(Number(e.target.value))}
          className="border p-2 rounded"
        />
        <button 
          onClick={generarTabla}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Generar Tabla
        </button>
      </div>
      <div>
        {tabla.map((linea, index) => (
          <p key={index}>{linea}</p>
        ))}
      </div>
    </div>
  );
};

export default TablasMul;
