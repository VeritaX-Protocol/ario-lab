// Lectura y consulta de etiquetas en el gateway del sandbox.
import { createHash } from 'node:crypto';
import type { Config } from './config.ts';

export interface Etiqueta {
  name: string;
  value: string;
}
export interface NodoTx {
  id: string;
  owner: { address: string; key: string };
  tags: Etiqueta[];
  data: { size: string; type: string | null };
}

export function sha256(datos: Uint8Array): string {
  return createHash('sha256').update(datos).digest('hex');
}

export async function leerRaw(config: Config, id: string): Promise<Uint8Array> {
  const respuesta = await fetch(new URL(`/raw/${encodeURIComponent(id)}`, config.gatewayUrl), {
    signal: AbortSignal.timeout(20_000),
    redirect: 'error',
  });
  if (!respuesta.ok) throw new Error(`gateway: HTTP ${respuesta.status}`);
  return new Uint8Array(await respuesta.arrayBuffer());
}

export async function consultarTx(config: Config, id: string): Promise<NodoTx | null> {
  const consulta = `query($ids:[ID!]){transactions(ids:$ids){edges{node{id owner{address key} tags{name value} data{size type}}}}}`;
  const respuesta = await fetch(new URL('/graphql', config.gatewayUrl), {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query: consulta, variables: { ids: [id] } }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!respuesta.ok) throw new Error(`graphql: HTTP ${respuesta.status}`);
  const cuerpo = (await respuesta.json()) as { data?: { transactions: { edges: { node: NodoTx }[] } } };
  return cuerpo.data?.transactions.edges[0]?.node ?? null;
}

// Espera a que el gateway indexe la transacción (el sandbox tarda unos segundos).
export async function esperarTx(config: Config, id: string, intentos = 20): Promise<{ nodo: NodoTx | null; segundos: number }> {
  const inicio = Date.now();
  for (let i = 0; i < intentos; i++) {
    const nodo = await consultarTx(config, id).catch(() => null);
    if (nodo) return { nodo, segundos: (Date.now() - inicio) / 1000 };
    await new Promise((r) => setTimeout(r, 3_000));
  }
  return { nodo: null, segundos: (Date.now() - inicio) / 1000 };
}

// Etiquetas que identifican un archivo ArFS. Se verifican contra la especificación en el ejercicio.
export const ETIQUETAS_ARFS = ['ArFS', 'Entity-Type', 'Drive-Id', 'File-Id', 'Parent-Folder-Id', 'Folder-Id', 'Drive-Privacy'];

export function etiquetasArfsPresentes(tags: Etiqueta[]): string[] {
  return tags.map((t) => t.name).filter((n) => ETIQUETAS_ARFS.includes(n));
}
