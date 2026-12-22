// Configuración del laboratorio. No valida la red: eso lo hace la guarda.
export interface Config {
  network: string;
  uploadUrl: string;
  paymentUrl: string;
  gatewayUrl: string;
  baseRpcUrl: string;
  maxSpendUsd: string;
}

export function leerConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    network: env.NETWORK ?? '',
    uploadUrl: env.UPLOAD_URL ?? '',
    paymentUrl: env.PAYMENT_URL ?? '',
    gatewayUrl: env.GATEWAY_URL ?? '',
    baseRpcUrl: env.BASE_RPC_URL ?? '',
    maxSpendUsd: env.MAX_SPEND_USD ?? '',
  };
}
