// Uso: npx tsx scripts/subir.ts <arweave|evm>
// Sube la plantilla con ese tipo de firma. Solo el sandbox (guarda de red).
import { leerConfig } from '../src/config.ts';
import { subir } from '../src/subida.ts';
import type { TipoFirma } from '../src/billeteras.ts';

process.loadEnvFile('.env.local');
const tipo = process.argv[2] as TipoFirma;
if (tipo !== 'arweave' && tipo !== 'evm') throw new Error('Uso: subir.ts <arweave|evm>');

try {
  console.log(await subir(leerConfig(), tipo));
} catch (error) {
  // Se imprime el error tal cual: es parte de lo que el ejercicio debe anotar.
  console.error(`ERROR al subir con firma ${tipo}:`, error instanceof Error ? `${error.name}: ${error.message}` : error);
  process.exitCode = 1;
}
