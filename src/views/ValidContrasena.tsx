import React, { useState, useEffect } from 'react';

const ValidContrasena: React.FC = () => {
  const [contrasena, setContrasena] = useState<string>('');
  const [requisitos, setRequisitos] = useState<{
    longitud: boolean;
    numero: boolean;
    mayuscula: boolean;
    caracterEspecial: boolean;
  }>({
    longitud: false,
    numero: false,
    mayuscula: false,
    caracterEspecial: false,
  });

  const [esValida, setEsValida] = useState<boolean>(false);

  useEffect(() => {
    // Verificar requisitos de la contraseña
    const nuevosRequisitos = {
      longitud: contrasena.length >= 8,
      numero: /\d/.test(contrasena),
      mayuscula: /[A-Z]/.test(contrasena),
      caracterEspecial: /[!@#$%^&*(),.?":{}|<>]/.test(contrasena),
    };

    setRequisitos(nuevosRequisitos);

    // Verificar si todos los requisitos se cumplen
    setEsValida(
      nuevosRequisitos.longitud &&
      nuevosRequisitos.numero &&
      nuevosRequisitos.mayuscula &&
      nuevosRequisitos.caracterEspecial
    );
  }, [contrasena]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Validador de Contraseñas</h1>
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <label htmlFor="contrasena" className="block">Contraseña:</label>
          <input
            id="contrasena"
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
        <div>
          <h2 className="font-semibold mb-2">Requisitos:</h2>
          <ul>
            <li className={`${requisitos.longitud ? 'text-green-500' : 'text-red-500'}`}>
              {requisitos.longitud ? '✓' : '✗'} Al menos 8 caracteres
            </li>
            <li className={`${requisitos.numero ? 'text-green-500' : 'text-red-500'}`}>
              {requisitos.numero ? '✓' : '✗'} Contiene un número
            </li>
            <li className={`${requisitos.mayuscula ? 'text-green-500' : 'text-red-500'}`}>
              {requisitos.mayuscula ? '✓' : '✗'} Contiene una letra mayúscula
            </li>
            <li className={`${requisitos.caracterEspecial ? 'text-green-500' : 'text-red-500'}`}>
              {requisitos.caracterEspecial ? '✓' : '✗'} Contiene un carácter especial
            </li>
          </ul>
        </div>
        {esValida && (
          <div className="text-green-600 font-bold">
            ¡Contraseña válida!
          </div>
        )}
      </div>
    </div>
  );
};

export default ValidContrasena;
