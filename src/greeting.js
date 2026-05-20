export const GREETING_TEMPLATES = [
  "¡Hola, {name}! Me he enterado de que eres la persona más genial del barrio hoy.",
  "¡Vaya, vaya! Pero si es {name}. Los astros dicen que hoy vas a programar sin bugs.",
  "¡Saludos, humano llamado {name}! He venido del año 3000 para decirte que tu código es asombroso.",
  "¡Hola, {name}! Si la vida te da limones... ¡compila un nuevo proyecto con pnpm!",
  "¡Alerta de crack! {name} acaba de entrar al servidor de la diversión."
];

export function getFunGreeting(name, index = null) {
  if (!name || name.trim() === '') {
    return "¡Ey, misterioso desconocido! Al menos dime cómo te llamas la próxima vez.";
  }
  
  const cleanName = name.trim();
  
  if (index !== null && index >= 0 && index < GREETING_TEMPLATES.length) {
    return GREETING_TEMPLATES[index].replace("{name}", cleanName);
  }
  
  const randomIndex = Math.floor(Math.random() * GREETING_TEMPLATES.length);
  return GREETING_TEMPLATES[randomIndex].replace("{name}", cleanName);
}
