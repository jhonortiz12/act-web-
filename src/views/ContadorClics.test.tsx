import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ContadorClics from './ContadorClics';

describe('ContadorClics Component', () => {
  // Limpiar localStorage y el DOM antes de cada prueba
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  test('renders click counter', () => {
    render(<ContadorClics />);
    
    const titleElement = screen.getByText(/Contador de Clics/i);
    expect(titleElement).toBeInTheDocument();

    const counterElement = screen.getByText(/Clics:/i);
    expect(counterElement).toHaveTextContent("Clics: 0");
  });

  test('increments click counter', () => {
    render(<ContadorClics />);
    
    const clickButton = screen.getByText(/Hacer Clic/i);
    
    fireEvent.click(clickButton);
    fireEvent.click(clickButton);
    fireEvent.click(clickButton);
    
    const counterElement = screen.getByText(/Clics:/i);
    expect(counterElement).toHaveTextContent("Clics: 3");
  });

  test('persists click count in local storage', () => {
    // Establecer un valor inicial en localStorage antes de renderizar
    localStorage.setItem('contadorClics', '2');

    // Renderizar el componente
    const { unmount } = render(<ContadorClics />);

    // Verificar que el contador se inicializa con el valor de localStorage
    const initialCounterElement = screen.getByText(/Clics:/i);
    expect(initialCounterElement.textContent).toBe("Clics: 2");

    // Desmontar y volver a renderizar para simular recarga
    unmount();
    render(<ContadorClics />);

    // Verificar que el valor persiste
    const rerenderedCounterElement = screen.getByText(/Clics:/i);
    expect(rerenderedCounterElement.textContent).toBe("Clics: 2");

    // Incrementar el contador
    const clickButton = screen.getByText(/Hacer Clic/i);
    fireEvent.click(clickButton);

    // Verificar que el contador se incrementa
    expect(rerenderedCounterElement.textContent).toBe("Clics: 3");

    // Verificar que el nuevo valor se guarda en localStorage
    expect(localStorage.getItem('contadorClics')).toBe('3');
  });
});
