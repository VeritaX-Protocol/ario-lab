// Sube la plantilla de ejemplo con el tipo de firma indicado y guarda el resultado.
import { createReadStream, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import type { Config } from './config.ts';
import type { TipoFirma } from './billeteras.ts';
import { clienteFirmado } from './turbo.ts';

export const RUTA_SVG = 'plantilla-ejemplo.svg';
export const RUTA_SALIDA = 'datos-salida.json';

export interface Subida {
  tipo: TipoFirma;
  repeticion: number;
  id: string;
  owner: string;
  winc: string;
  bytes: number;
  momento: string;
}

export function leerSalida(): Subida[] {
  return existsSync(RUTA_SALIDA) ? (JSON.parse(readFileSync(RUTA_SALIDA, 'utf8')) as Subida[]) : [];
}

export async function subir(config: Config, tipo: TipoFirma): Promise<Subida> {
  const turbo = clienteFirmado(config, tipo);
  const bytes = statSync(RUTA_SVG).size;
  const respuesta = await turbo.uploadFile({
    fileStreamFactory: () => createReadStream(RUTA_SVG),
    fileSizeFactory: () => bytes,
    dataItemOpts: {
      tags: [
        { name: 'Content-Type', value: 'image/svg+xml' },
        { name: 'App-Name', value: 'veritax-ario-lab' }, // etiqueta propia del laboratorio
      ],
    },
  });
  const previas = leerSalida();
  const registro: Subida = {
    tipo,
    repeticion: previas.filter((s) => s.tipo === tipo).length + 1,
    id: respuesta.id,
    owner: respuesta.owner,
    winc: respuesta.winc,
    bytes,
    momento: new Date().toISOString(),
  };
  writeFileSync(RUTA_SALIDA, JSON.stringify([...previas, registro], null, 2) + '\n');
  return registro;
}
