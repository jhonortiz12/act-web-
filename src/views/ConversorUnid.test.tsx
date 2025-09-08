import { render, screen, fireEvent } from '@testing-library/react';
import ConversorUnid from './ConversorUnid';

describe('ConversorUnid Component', () => {
  test('renders unit converter', () => {
    render(<ConversorUnid />);
    
    // Verificar que el título esté presente
    const titleElement = screen.getByText(/Conversor de Unidades/i);
    expect(titleElement).toBeInTheDocument();
    
    // Verificar que hay inputs para valor y tipo de conversión
    const valueInput = screen.getByLabelText(/Valor/i);
    const fromUnitSelect = screen.getByRole('combobox', { name: /De/i });
    const toUnitSelect = screen.getByRole('combobox', { name: /A/i });
    
    expect(valueInput).toBeInTheDocument();
    expect(fromUnitSelect).toBeInTheDocument();
    expect(toUnitSelect).toBeInTheDocument();
    
    // Verificar que hay un botón de convertir
    const convertButton = screen.getByText(/Convertir/i);
    expect(convertButton).toBeInTheDocument();
  });

  test('converts units correctly', () => {
    render(<ConversorUnid />);
    
    // Encontrar elementos
    const valueInput = screen.getByLabelText(/Valor/i);
    const fromUnitSelect = screen.getByRole('combobox', { name: /De/i });
    const toUnitSelect = screen.getByRole('combobox', { name: /A/i });
    const convertButton = screen.getByText(/Convertir/i);
    
    // Ingresar valores
    fireEvent.change(valueInput, { target: { value: '1' } });
    fireEvent.change(fromUnitSelect, { target: { value: 'km' } });
    fireEvent.change(toUnitSelect, { target: { value: 'm' } });
    fireEvent.click(convertButton);
    
    // Verificar resultado de conversión
    const resultElement = screen.getByDisplayValue('1000.00');
    expect(resultElement).toBeInTheDocument();
  });

  test('handles different conversion scenarios', () => {
    render(<ConversorUnid />);
    
    // Encontrar elementos
    const valueInput = screen.getByLabelText(/Valor/i);
    const fromUnitSelect = screen.getByRole('combobox', { name: /De/i });
    const toUnitSelect = screen.getByRole('combobox', { name: /A/i });
    const convertButton = screen.getByText(/Convertir/i);
    
    // Prueba de conversión de metros a kilómetros
    fireEvent.change(valueInput, { target: { value: '1000' } });
    fireEvent.change(fromUnitSelect, { target: { value: 'm' } });
    fireEvent.change(toUnitSelect, { target: { value: 'km' } });
    fireEvent.click(convertButton);
    
    const resultElement = screen.getByDisplayValue('1.00');
    expect(resultElement).toBeInTheDocument();
  });
});
