// Clientes de Turbo apuntando SIEMPRE al sandbox (pasan por la guarda).
import { TurboFactory } from '@ardrive/turbo-sdk';
import type { Config } from './config.ts';
import { exigirSandbox } from './guarda.ts';
import { firmadorArweave, firmadorEvm, type TipoFirma } from './billeteras.ts';

export function clienteSinFirma(config: Config, token: 'arweave' | 'base-eth') {
  exigirSandbox(config);
  return TurboFactory.unauthenticated({
    token,
    paymentServiceConfig: { url: config.paymentUrl },
    uploadServiceConfig: { url: config.uploadUrl },
  });
}

export function clienteFirmado(config: Config, tipo: TipoFirma) {
  exigirSandbox(config);
  const comunes = {
    paymentServiceConfig: { url: config.paymentUrl },
    uploadServiceConfig: { url: config.uploadUrl },
    gatewayUrl: config.baseRpcUrl, // RPC de Base Sepolia: evita el de mainnet por omisión
  };
  return tipo === 'arweave'
    ? TurboFactory.authenticated({ ...comunes, token: 'arweave', signer: firmadorArweave() })
    : TurboFactory.authenticated({ ...comunes, token: 'base-eth', signer: firmadorEvm() });
}
