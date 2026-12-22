// Uso: npx tsx scripts/etiquetas.ts <id>   Etiquetas y dueño por GraphQL; confirma que faltan las de ArFS.
import { leerConfig } from '../src/config.ts';
import { esperarTx, etiquetasArfsPresentes } from '../src/gateway.ts';

process.loadEnvFile('.env.local');
const id = process.argv[2];
if (!id) throw new Error('Uso: etiquetas.ts <id>');
const { nodo, segundos } = await esperarTx(leerConfig(), id);
if (!nodo) {
  console.log(`No apareció en GraphQL tras ${segundos.toFixed(0)} s`);
} else {
  console.log({ segundosHastaIndexar: segundos, owner: nodo.owner.address, tamaño: nodo.data.size, tipo: nodo.data.type });
  console.log('etiquetas:', nodo.tags.map((t) => `${t.name}=${t.value}`));
  console.log('etiquetas ArFS presentes:', etiquetasArfsPresentes(nodo.tags));
}
