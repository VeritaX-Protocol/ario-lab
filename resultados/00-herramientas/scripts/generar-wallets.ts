// Genera las wallets de prueba una sola vez. Nunca sobrescribe ni imprime llaves.
import { createECDH, generateKeyPairSync } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { direccionArweave, direccionEvm } from '../src/direcciones.ts';

const CARPETA = 'wallets';
mkdirSync(CARPETA, { recursive: true, mode: 0o700 });

function guardarSiNoExiste(ruta: string, generar: () => object): Record<string, string> {
  if (!existsSync(ruta)) writeFileSync(ruta, JSON.stringify(generar()), { flag: 'wx', mode: 0o600 });
  return JSON.parse(readFileSync(ruta, 'utf8')) as Record<string, string>;
}

function llaveArweave(): object {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 4096, publicExponent: 0x10001 });
  return privateKey.export({ format: 'jwk' });
}

function llaveBase(): object {
  const ecdh = createECDH('secp256k1');
  ecdh.generateKeys();
  const privada = ecdh.getPrivateKey('hex').padStart(64, '0');
  return { privateKey: '0x' + privada, address: direccionEvm(ecdh.getPublicKey()) };
}

const direcciones = {
  entidadA: direccionArweave(guardarSiNoExiste(`${CARPETA}/entidad-a.jwk.json`, llaveArweave).n!),
  entidadB: direccionArweave(guardarSiNoExiste(`${CARPETA}/entidad-b.jwk.json`, llaveArweave).n!),
  pagadoraBase: guardarSiNoExiste(`${CARPETA}/pagadora-base.json`, llaveBase).address!,
};

writeFileSync(`${CARPETA}/direcciones.json`, JSON.stringify(direcciones, null, 2) + '\n');
console.log(direcciones);
