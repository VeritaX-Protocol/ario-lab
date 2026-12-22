// Lee las llaves de prueba de wallets/. Nunca imprime ni devuelve nada que no sea para firmar.
import { readFileSync } from 'node:fs';
import { ArweaveSigner, EthereumSigner } from '@ardrive/turbo-sdk';

export type TipoFirma = 'arweave' | 'evm';

interface LlaveBase {
  privateKey: string;
  address: string;
}

export function firmadorArweave() {
  const jwk = JSON.parse(readFileSync('wallets/entidad-a.jwk.json', 'utf8'));
  return new ArweaveSigner(jwk);
}

export function firmadorEvm() {
  const { privateKey } = JSON.parse(readFileSync('wallets/pagadora-base.json', 'utf8')) as LlaveBase;
  // EthereumSigner espera la llave privada sin el prefijo 0x.
  return new EthereumSigner(privateKey.replace(/^0x/, ''));
}
