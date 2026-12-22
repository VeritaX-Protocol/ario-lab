// Tabla comparativa de tipos de firma, y cupo gratis antes y después de cada subida.
// Uso: npx tsx scripts/firmas.ts   (solo consulta; las subidas las hace subir.ts)
import { readFileSync } from 'node:fs';
import { leerConfig } from '../src/config.ts';
import { clienteSinFirma } from '../src/turbo.ts';
import { leerSalida } from '../src/subida.ts';
import { esperarTx, etiquetasArfsPresentes } from '../src/gateway.ts';

process.loadEnvFile('.env.local');
const config = leerConfig();
const sinFirma = clienteSinFirma(config, 'arweave');
const dirs = JSON.parse(readFileSync('wallets/direcciones.json', 'utf8')) as { pagadoraBase: string };
const filas = [];
for (const s of leerSalida()) {
  const { nodo, segundos } = await esperarTx(config, s.id, 3);
  const cupo = await sinFirma.getFreeStatus(s.tipo === 'evm' ? dirs.pagadoraBase : s.owner).catch((e: unknown) => `error: ${e instanceof Error ? e.message : String(e)}`);
  filas.push({
    firma: `${s.tipo} #${s.repeticion}`,
    id: s.id,
    ownerEnRespuesta: s.owner,
    ownerEnGraphQL: nodo?.owner.address ?? '(no indexado)',
    wincCobrado: s.winc,
    etiquetasArfs: nodo ? etiquetasArfsPresentes(nodo.tags).length : '?',
    cupoRestante: typeof cupo === 'string' ? cupo : JSON.stringify(cupo),
    segundosIndexar: nodo ? segundos.toFixed(0) : '-',
  });
}
console.table(filas);
