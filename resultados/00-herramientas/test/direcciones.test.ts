import assert from 'node:assert/strict';
import { createECDH, generateKeyPairSync } from 'node:crypto';
import { test } from 'node:test';
import { JWKWallet } from 'ardrive-core-js';
import { direccionArweave, direccionEvm } from '../src/direcciones.ts';

test('EVM: vector conocido de la llave privada 1', () => {
  const ecdh = createECDH('secp256k1');
  ecdh.setPrivateKey(Buffer.from('1'.padStart(64, '0'), 'hex'));
  assert.equal(direccionEvm(ecdh.getPublicKey()), '0x7e5f4552091a69125d5dfcb7b8c2659029395bdf');
});

test('Arweave: coincide con la dirección que calcula ardrive-core-js', async () => {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 4096, publicExponent: 0x10001 });
  const jwk = privateKey.export({ format: 'jwk' }) as ConstructorParameters<typeof JWKWallet>[0];
  const deLaLibreria = await new JWKWallet(jwk).getAddress();
  assert.equal(direccionArweave(jwk.n), String(deLaLibreria));
});
