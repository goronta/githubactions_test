import { createInterface } from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { getFunGreeting } from './greeting.js';

async function main() {
  const rl = createInterface({ input, output });

  console.log("========================================");
  console.log(" Bienvenido al Saludador Moderno v1.0   ");
  console.log("========================================\n");

  try {
    const name = await rl.question('¿Cómo te llamas? ');
    const greeting = getFunGreeting(name);
    console.log(`\n${greeting}\n`);
  } catch (err) {
    console.error('Ocurrió un error:', err);
  } finally {
    rl.close();
  }
}

main();
