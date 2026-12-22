// Cupo gratis y saldo de las dos direcciones que firman, sin llaves (solo direcciones públicas).
import { readFileSync } from 'node:fs';
import { leerConfig } from '../src/config.ts';
import { clienteSinFirma } from '../src/turbo.ts';

process.loadEnvFile('.env.local');
const config = leerConfig();
const d = JSON.parse(readFileSync('wallets/direcciones.json', 'utf8')) as { entidadA: string; pagadoraBase: string };
const turbo = clienteSinFirma(config, 'arweave');
for (const [nombre, dir] of Object.entries({ 'Arweave (entidad A)': d.entidadA, 'EVM (pagadora Base)': d.pagadoraBase })) {
  const cupo = await turbo.getFreeStatus(dir).catch((e: unknown) => `error: ${e instanceof Error ? e.message : String(e)}`);
  const saldo = await turbo.getBalance(dir).then((b) => b.winc).catch((e: unknown) => `error: ${e instanceof Error ? e.message : String(e)}`);
  console.log(nombre, dir, '| cupo:', JSON.stringify(cupo), '| saldo winc:', saldo);
}
