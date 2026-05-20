import { describe, it, expect } from 'vitest';
import { getFunGreeting, GREETING_TEMPLATES } from '../src/greeting.js';

describe('Pruebas de getFunGreeting', () => {
  it('debería retornar un mensaje especial si el nombre está vacío', () => {
    const greeting = getFunGreeting('');
    expect(greeting).toBe('¡Ey, misterioso desconocido! Al menos dime cómo te llamas la próxima vez.');
  });

  it('debería retornar un mensaje especial si el nombre es solo espacios', () => {
    const greeting = getFunGreeting('   ');
    expect(greeting).toBe('¡Ey, misterioso desconocido! Al menos dime cómo te llamas la próxima vez.');
  });

  it('debería incluir el nombre del usuario en el saludo', () => {
    const name = 'Carlos';
    const greeting = getFunGreeting(name);
    expect(greeting).toContain(name);
  });

  it('debería retornar un saludo específico usando el índice', () => {
    const name = 'Ana';
    GREETING_TEMPLATES.forEach((template, index) => {
      const greeting = getFunGreeting(name, index);
      const expected = template.replace('{name}', name);
      expect(greeting).toBe(expected);
    });
  });

  it('debería retornar un saludo aleatorio válido si no se especifica índice', () => {
    const name = 'Luis';
    const greeting = getFunGreeting(name);
    
    const validGreetings = GREETING_TEMPLATES.map(template => template.replace('{name}', name));
    expect(validGreetings).toContain(greeting);
  });
});
