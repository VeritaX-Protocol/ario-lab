// El SDK usa mainnet si no se le indica otra cosa: todo script pasa primero por aquí.
// Solo revisa la configuración; no intercepta las peticiones internas de las librerías.
import type { Config } from './config.ts';

const HOSTS_SANDBOX = {
  uploadUrl: 'upload.services.ar-io.dev',
  paymentUrl: 'payment.services.ar-io.dev',
  gatewayUrl: 'ar-io.dev',
  baseRpcUrl: 'sepolia.base.org',
} as const;

function exigirUrl(nombre: string, valor: string, host: string): void {
  const url = URL.canParse(valor) ? new URL(valor) : null;
  const valida =
    url !== null &&
    url.protocol === 'https:' &&
    url.hostname === host &&
    url.port === '' &&
    url.username === '' &&
    url.password === '' &&
    url.pathname === '/' &&
    url.search === '';
  // No se imprime el valor: podría traer credenciales.
  if (!valida) throw new Error(`Guarda: ${nombre} debe ser https://${host}`);
}

export function exigirSandbox(config: Config): void {
  if (config.network !== 'sandbox') throw new Error('Guarda: NETWORK debe ser "sandbox"');
  if (config.maxSpendUsd !== '0') throw new Error('Guarda: MAX_SPEND_USD debe ser "0" en el sandbox');
  for (const [clave, host] of Object.entries(HOSTS_SANDBOX)) {
    exigirUrl(clave, config[clave as keyof typeof HOSTS_SANDBOX], host);
  }
}
