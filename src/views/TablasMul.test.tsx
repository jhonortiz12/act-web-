import { render, screen, fireEvent } from '@testing-library/react';
import TablasMul from './TablasMul';

describe('TablasMul Component', () => {
  test('renders multiplication table generator', () => {
    render(<TablasMul />);
    
    // Verificar que el título esté presente
    const titleElement = screen.getByText(/Tablas de Multiplicar/i);
    expect(titleElement).toBeInTheDocument();
    
    // Verificar que hay un input para el número
    const inputElement = screen.getByLabelText(/Número/i);
    expect(inputElement).toBeInTheDocument();
    
    // Verificar que hay un botón de generar
    const buttonElement = screen.getByText(/Generar Tabla/i);
    expect(buttonElement).toBeInTheDocument();
  });

  test('generates multiplication table correctly', () => {
    render(<TablasMul />);
    
    // Encontrar input y botón
    const inputElement = screen.getByLabelText(/Número/i);
    const buttonElement = screen.getByText(/Generar Tabla/i);
    
    // Ingresar un número y hacer clic
    fireEvent.change(inputElement, { target: { value: '5' } });
    fireEvent.click(buttonElement);
    
    // Verificar que se muestren los resultados correctos
    expect(screen.getByText('5 x 1 = 5')).toBeInTheDocument();
    expect(screen.getByText('5 x 2 = 10')).toBeInTheDocument();
    expect(screen.getByText('5 x 10 = 50')).toBeInTheDocument();
  });
});
