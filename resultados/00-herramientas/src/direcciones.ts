// Dirección pública a partir de la parte pública de cada llave.
import { createHash } from 'node:crypto';
import { keccak_256 } from '@noble/hashes/sha3.js';

// Arweave: SHA-256 del módulo RSA (campo "n" del JWK), en base64url.
export function direccionArweave(n: string): string {
  return createHash('sha256').update(Buffer.from(n, 'base64url')).digest('base64url');
}

// Base (EVM): últimos 20 bytes del Keccak-256 de la llave pública sin el prefijo 0x04.
export function direccionEvm(publicaSinComprimir: Uint8Array): string {
  return '0x' + Buffer.from(keccak_256(publicaSinComprimir.subarray(1)).subarray(-20)).toString('hex');
}
