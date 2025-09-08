import { render, screen, fireEvent } from '@testing-library/react';
import ValidContrasena from './ValidContrasena';

describe('ValidContrasena Component', () => {
  test('renders password validator', () => {
    render(<ValidContrasena />);
    
    // Verificar que el título esté presente
    const titleElement = screen.getByText(/Validador de Contraseñas/i);
    expect(titleElement).toBeInTheDocument();
    
    // Verificar que hay un input para la contraseña
    const passwordInput = screen.getByLabelText(/Contraseña/i);
    expect(passwordInput).toBeInTheDocument();
    
    // Verificar requisitos iniciales
    const longitudRequisito = screen.getByText(/Al menos 8 caracteres/i);
    const numeroRequisito = screen.getByText(/Contiene un número/i);
    const mayusculaRequisito = screen.getByText(/Contiene una letra mayúscula/i);
    const caracterEspecialRequisito = screen.getByText(/Contiene un carácter especial/i);
    
    expect(longitudRequisito).toBeInTheDocument();
    expect(numeroRequisito).toBeInTheDocument();
    expect(mayusculaRequisito).toBeInTheDocument();
    expect(caracterEspecialRequisito).toBeInTheDocument();
  });

  test('validates password strength', () => {
    render(<ValidContrasena />);
    
    // Encontrar input de contraseña
    const passwordInput = screen.getByLabelText(/Contraseña/i);
    
    // Probar contraseña débil
    fireEvent.change(passwordInput, { target: { value: 'weak' } });
    
    // Verificar que los requisitos no se cumplen
    const longitudRequisito = screen.getByText(/Al menos 8 caracteres/i);
    const numeroRequisito = screen.getByText(/Contiene un número/i);
    const mayusculaRequisito = screen.getByText(/Contiene una letra mayúscula/i);
    const caracterEspecialRequisito = screen.getByText(/Contiene un carácter especial/i);
    
    expect(longitudRequisito).toHaveClass('text-red-500');
    expect(numeroRequisito).toHaveClass('text-red-500');
    expect(mayusculaRequisito).toHaveClass('text-red-500');
    expect(caracterEspecialRequisito).toHaveClass('text-red-500');
    
    // Probar contraseña fuerte
    fireEvent.change(passwordInput, { target: { value: 'StrongP@ssw0rd123!' } });
    
    // Verificar que todos los requisitos se cumplen
    expect(longitudRequisito).toHaveClass('text-green-500');
    expect(numeroRequisito).toHaveClass('text-green-500');
    expect(mayusculaRequisito).toHaveClass('text-green-500');
    expect(caracterEspecialRequisito).toHaveClass('text-green-500');
    
    // Verificar mensaje de contraseña válida
    const validMessage = screen.getByText(/Contraseña válida!/i);
    expect(validMessage).toBeInTheDocument();
  });
});
