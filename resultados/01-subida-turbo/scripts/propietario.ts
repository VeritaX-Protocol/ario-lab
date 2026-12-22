// Comprueba, sin imprimir llaves, que el "owner" del item firmado con EVM es base64url(SHA-256(clave pública sin comprimir)).
import { createECDH, createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { leerSalida } from '../src/subida.ts';

const { privateKey } = JSON.parse(readFileSync('wallets/pagadora-base.json', 'utf8')) as { privateKey: string };
const ecdh = createECDH('secp256k1');
ecdh.setPrivateKey(Buffer.from(privateKey.replace(/^0x/, ''), 'hex'));
const publicaSinComprimir = ecdh.getPublicKey(); // 65 bytes (0x04 + X + Y)
const derivado = createHash('sha256').update(publicaSinComprimir).digest('base64url');
const ownerRegistrado = leerSalida().find((s) => s.tipo === 'evm')?.owner;
console.log({ coincide: derivado === ownerRegistrado, bytesClavePublica: publicaSinComprimir.length });
