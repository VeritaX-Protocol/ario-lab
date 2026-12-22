import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leerConfig, type Config } from '../src/config.ts';
import { exigirSandbox } from '../src/guarda.ts';

const buena: Config = {
  network: 'sandbox',
  uploadUrl: 'https://upload.services.ar-io.dev',
  paymentUrl: 'https://payment.services.ar-io.dev',
  gatewayUrl: 'https://ar-io.dev',
  baseRpcUrl: 'https://sepolia.base.org',
  maxSpendUsd: '0',
};

test('acepta la configuración del sandbox', () => {
  assert.doesNotThrow(() => exigirSandbox(buena));
});

test('rechaza una configuración sin variables', () => {
  assert.throws(() => exigirSandbox(leerConfig({})), /Guarda/);
});

const malos: [keyof Config, string][] = [
  ['network', 'mainnet'],
  ['network', ''],
  ['maxSpendUsd', '5'],
  ['maxSpendUsd', ''],
  // mainnet
  ['uploadUrl', 'https://upload.ardrive.io'],
  ['paymentUrl', 'https://payment.ardrive.io'],
  ['gatewayUrl', 'https://arweave.net'],
  ['baseRpcUrl', 'https://mainnet.base.org'],
  // parecidos y trampas
  ['gatewayUrl', 'https://ar-io.dev.evil.com'],
  ['gatewayUrl', 'https://evil-ar-io.dev'],
  ['gatewayUrl', 'https://ar-io.dev@evil.com'],
  ['gatewayUrl', 'https://user:clave@ar-io.dev'],
  ['gatewayUrl', 'https://evil.com/https://ar-io.dev'],
  ['gatewayUrl', 'https://ar-io.dev:8443'],
  ['gatewayUrl', 'http://ar-io.dev'],
  ['gatewayUrl', 'ar-io.dev'],
  ['uploadUrl', 'https://payment.services.ar-io.dev'],
];

for (const clave of ['uploadUrl', 'paymentUrl', 'gatewayUrl', 'baseRpcUrl'] as const) {
  malos.push([clave, '']);
}

for (const [clave, valor] of malos) {
  test(`rechaza ${clave}=${JSON.stringify(valor)}`, () => {
    assert.throws(() => exigirSandbox({ ...buena, [clave]: valor }), /Guarda/);
  });
}
