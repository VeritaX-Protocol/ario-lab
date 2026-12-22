// Uso: npx tsx scripts/leer.ts <id>   Lee por /raw/<id> y compara byte a byte con el SVG original.
import { readFileSync } from 'node:fs';
import { leerConfig } from '../src/config.ts';
import { leerRaw, sha256 } from '../src/gateway.ts';
import { RUTA_SVG } from '../src/subida.ts';

process.loadEnvFile('.env.local');
const id = process.argv[2];
if (!id) throw new Error('Uso: leer.ts <id>');
const config = leerConfig();
const original = readFileSync(RUTA_SVG);
const inicio = Date.now();
const leido = await leerRaw(config, id);
console.log({ idéntico: Buffer.compare(original, leido) === 0, bytes: leido.length, sha256: sha256(leido), ms: Date.now() - inicio });
