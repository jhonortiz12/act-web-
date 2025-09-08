import React, { useState } from 'react';

const ConversorUnid: React.FC = () => {
  const [valorOrigen, setValorOrigen] = useState<string>('');
  const [valorDestino, setValorDestino] = useState<string>('');
  const [unidadOrigen, setUnidadOrigen] = useState<string>('km');
  const [unidadDestino, setUnidadDestino] = useState<string>('m');

  const convertirUnidades = () => {
    const valor = parseFloat(valorOrigen);
    
    // Conversiones básicas
    const conversiones: {[key: string]: {[key: string]: (x: number) => number}} = {
      km: {
        m: (x) => x * 1000,
        cm: (x) => x * 100000,
      },
      m: {
        km: (x) => x / 1000,
        cm: (x) => x * 100,
      },
      cm: {
        km: (x) => x / 100000,
        m: (x) => x / 100,
      }
    };

    if (!isNaN(valor)) {
      const resultado = conversiones[unidadOrigen][unidadDestino](valor);
      setValorDestino(resultado.toFixed(2));
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Conversor de Unidades</h1>
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <label htmlFor="valor" className="block">Valor:</label>
          <input
            id="valor"
            type="number"
            value={valorOrigen}
            onChange={(e) => setValorOrigen(e.target.value)}
            className="border p-2 rounded"
          />
          <label htmlFor="unidadOrigen" className="sr-only">De</label>
          <select 
            id="unidadOrigen"
            value={unidadOrigen}
            onChange={(e) => setUnidadOrigen(e.target.value)}
            className="border p-2 rounded"
            aria-label="De"
          >
            <option value="km">Kilómetros</option>
            <option value="m">Metros</option>
            <option value="cm">Centímetros</option>
          </select>
        </div>
        <div className="flex items-center space-x-4">
          <label htmlFor="resultado" className="block">Resultado:</label>
          <input
            id="resultado"
            type="text"
            value={valorDestino}
            readOnly
            className="border p-2 rounded bg-gray-100"
          />
          <label htmlFor="unidadDestino" className="sr-only">A</label>
          <select 
            id="unidadDestino"
            value={unidadDestino}
            onChange={(e) => setUnidadDestino(e.target.value)}
            className="border p-2 rounded"
            aria-label="A"
          >
            <option value="m">Metros</option>
            <option value="km">Kilómetros</option>
            <option value="cm">Centímetros</option>
          </select>
        </div>
        <button 
          onClick={convertirUnidades}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Convertir
        </button>
      </div>
    </div>
  );
};

export default ConversorUnid;
