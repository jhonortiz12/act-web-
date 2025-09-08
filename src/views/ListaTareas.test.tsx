import { render, screen, fireEvent } from '@testing-library/react';
import ListaTareas from './ListaTareas';

describe('ListaTareas Component', () => {
  test('renders and adds a task', () => {
    render(<ListaTareas />);
    
    // Verificar que el input esté presente
    const inputElement = screen.getByPlaceholderText(/Nueva tarea/i);
    expect(inputElement).toBeInTheDocument();

    // Verificar que el botón de agregar esté presente
    const addButton = screen.getByText(/Agregar/i);
    expect(addButton).toBeInTheDocument();

    // Agregar una tarea
    fireEvent.change(inputElement, { target: { value: 'Tarea de prueba' } });
    fireEvent.click(addButton);

    // Verificar que la tarea aparezca en la lista
    const taskElement = screen.getByText(/Tarea de prueba/i);
    expect(taskElement).toBeInTheDocument();
  });

  test('completes and deletes a task', () => {
    render(<ListaTareas />);
    
    // Agregar una tarea
    const inputElement = screen.getByPlaceholderText(/Nueva tarea/i);
    const addButton = screen.getByText(/Agregar/i);
    fireEvent.change(inputElement, { target: { value: 'Tarea de prueba' } });
    fireEvent.click(addButton);

    // Marcar la tarea como completada
    const completeButton = screen.getByText(/Completar/i);
    fireEvent.click(completeButton);

    // Verificar que la tarea tenga la clase de completada
    const taskListItems = screen.getAllByTestId(/tarea-/);
    const completedTask = taskListItems[0];
    expect(completedTask).toHaveClass('line-through');

    // Encontrar y eliminar la tarea
    const deleteButton = screen.getByText(/Eliminar/i);
    fireEvent.click(deleteButton);

    // Verificar que la tarea ya no esté en el documento
    const deletedTask = screen.queryByText(/Tarea de prueba/i);
    expect(deletedTask).not.toBeInTheDocument();
  });
});
