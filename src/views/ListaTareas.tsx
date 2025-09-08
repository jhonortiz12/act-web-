import React, { useState } from 'react';

interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
}

const ListaTareas: React.FC = () => {
  const [nuevaTarea, setNuevaTarea] = useState<string>('');
  const [tareas, setTareas] = useState<Tarea[]>([]);

  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') return;

    const tarea: Tarea = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false
    };

    setTareas([...tareas, tarea]);
    setNuevaTarea('');
  };

  const eliminarTarea = (id: number) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  const completarTarea = (id: number) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas</h1>
      <div className="flex mb-4">
        <label htmlFor="nuevaTarea" className="sr-only">Nueva Tarea</label>
        <input
          id="nuevaTarea"
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Ingrese una nueva tarea"
          className="border p-2 rounded-l flex-grow"
          aria-label="Nueva Tarea"
        />
        <button 
          onClick={agregarTarea}
          className="bg-blue-500 text-white p-2 rounded-r"
        >
          Agregar Tarea
        </button>
      </div>
      {tareas.length === 0 ? (
        <p className="text-gray-500">No hay tareas</p>
      ) : (
        <ul className="space-y-2">
          {tareas.map((tarea) => (
            <li 
              key={tarea.id} 
              className={`flex items-center justify-between p-2 rounded ${
                tarea.completada ? 'bg-green-100 line-through' : 'bg-gray-100'
              }`}
              data-testid={`tarea-${tarea.id}`}
            >
              <span>{tarea.texto}</span>
              <div className="space-x-2">
                <button 
                  onClick={() => completarTarea(tarea.id)}
                  className="bg-green-500 text-white p-1 rounded text-sm"
                >
                  {tarea.completada ? 'Deshacer' : 'Completar'}
                </button>
                <button 
                  onClick={() => eliminarTarea(tarea.id)}
                  className="bg-red-500 text-white p-1 rounded text-sm"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListaTareas;
