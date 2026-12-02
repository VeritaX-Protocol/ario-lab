// Solo lectura: salud del sandbox, saldo y cupo. Usa direcciones públicas, no llaves.
import { readFileSync } from 'node:fs';
import { TurboFactory } from '@ardrive/turbo-sdk';
import { leerConfig } from '../src/config.ts';
import { exigirSandbox } from '../src/guarda.ts';

process.loadEnvFile('.env.local');
const config = leerConfig();
exigirSandbox(config);

interface Direcciones {
  entidadA: string;
  entidadB: string;
  pagadoraBase: string;
}
const direcciones = JSON.parse(readFileSync('wallets/direcciones.json', 'utf8')) as Direcciones;
const CHAIN_ID_BASE_SEPOLIA = 84532;

async function intentar(etiqueta: string, accion: () => Promise<string>): Promise<void> {
  try {
    console.log(`  ${etiqueta}: ${await accion()}`);
  } catch (error) {
    process.exitCode = 1;
    console.log(`  ${etiqueta}: ERROR ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function salud(url: URL): Promise<string> {
  const respuesta = await fetch(url, { signal: AbortSignal.timeout(15_000), redirect: 'error' });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return `HTTP ${respuesta.status} ${(await respuesta.text()).slice(0, 400)}`;
}

async function rpc(metodo: string, params: string[]): Promise<bigint> {
  const respuesta = await fetch(config.baseRpcUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: metodo, params }),
    signal: AbortSignal.timeout(15_000),
  });
  const cuerpo = (await respuesta.json()) as { result?: string };
  if (!cuerpo.result) throw new Error(`RPC sin resultado (HTTP ${respuesta.status})`);
  return BigInt(cuerpo.result);
}

console.log('Servicios del sandbox');
await intentar('subida ', () => salud(new URL('/v1/info', config.uploadUrl)));
await intentar('pago   ', () => salud(new URL('/v1/info', config.paymentUrl)));
await intentar('gateway', () => salud(new URL('/ar-io/healthcheck', config.gatewayUrl)));

const turbo = TurboFactory.unauthenticated({
  token: 'arweave',
  paymentServiceConfig: { url: config.paymentUrl },
  uploadServiceConfig: { url: config.uploadUrl },
});

for (const [nombre, direccion] of Object.entries({ 'Entidad A': direcciones.entidadA, 'Entidad B': direcciones.entidadB })) {
  console.log(`${nombre} (Arweave): ${direccion}`);
  await intentar('saldo (winc)      ', async () => (await turbo.getBalance(direccion)).winc);
  await intentar('cupo gratis (resp.)', async () => JSON.stringify(await turbo.getFreeStatus(direccion)));
}

console.log(`Pagadora (Base Sepolia): ${direcciones.pagadoraBase}`);
await intentar('chainId  ', async () => {
  const id = Number(await rpc('eth_chainId', []));
  if (id !== CHAIN_ID_BASE_SEPOLIA) throw new Error(`chainId inesperado: ${id}`);
  return String(id);
});
await intentar('saldo wei', async () => String(await rpc('eth_getBalance', [direcciones.pagadoraBase, 'latest'])));
