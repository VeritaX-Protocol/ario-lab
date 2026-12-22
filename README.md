# ario-lab

🌐 **English** · [Español](README.es.md)

**Conceptual lab. Not product code.** Status: partly done. Arweave became a separate subsystem, [`perpetua`](https://github.com/VeritaX-Protocol/Perpetua); this lab stays as input.

Short, disposable exercises to understand how to store **certificate templates (SVG)** on **Arweave** so that **they show in [ArDrive](https://ardrive.io/)**, what it costs and how each entity pays only for its own designs. The goal is to have judgment when designing the own engine of [VeritaX Protocol](https://github.com/VeritaX-Protocol), not to build the product.

```
Entity browser                                       VeritaX server
  SVG ─► ardrive-core-js (ArFS) ─► Turbo ─► Arweave ─┬─► app.ardrive.io (the entity sees it)
  signs with the entity wallet                       └─► ar.io gateway ◄── the server reads, validates and records the id
```

- **Custody:** the platform does not hold entity keys. The stage-1 decision (each entity signs with MetaMask and funds USDC on Base) was partly replaced on 2026-12-15: the platform prepays Turbo credits and charges the entity in USD credits (Turbo accepts neither Stellar nor XLM). Details in [`perpetua`](https://github.com/VeritaX-Protocol/Perpetua).
- **Main library:** `ardrive-core-js`. `@ardrive/turbo-sdk` is used to quote, fund and as a contrast. The [parts map](LEEME.md#2-mapa-de-piezas-para-no-confundirlas) explains the difference between ArDrive, Turbo and ar.io.
- **Network:** ar.io sandbox (testnet, ephemeral data). Only exercise 10 uploads to mainnet, because sandbox data does not reach real Arweave.
- **Data:** invented test SVGs only. Whatever is uploaded to Arweave is public by id.
- **Related:** [eas-lab](https://github.com/VeritaX-Protocol/eas-lab) and [sas-lab](https://github.com/VeritaX-Protocol/sas-lab).

Each exercise is a self-contained TypeScript project in `resultados/NN-name/`. Rules, setup and note template: [LEEME.md](LEEME.md) (Spanish).

## Exercises and status

| # | Exercise | What is learned | Network | Status |
|---|---|---|---|---|
| 00 | [Tools](ejercicios/ejercicio-00-herramientas.md) | Libraries, test wallets and network guard | Sandbox | Done · [result](resultados/00-herramientas/) |
| 01 | [Direct upload and signatures](ejercicios/ejercicio-01-subida-turbo.md) | Which signatures the sandbox accepts and what is missing without ArFS | Sandbox | Done · [result](resultados/01-subida-turbo/) |
| 02 | [Upload to ArDrive with ArFS](ejercicios/ejercicio-02-ardrive-arfs.md) | Drive and file; **which identity owns the item with MetaMask** | Sandbox | Planned |
| 03 | [The ids](ejercicios/ejercicio-03-ids.md) | Which one goes on-chain and registered templates | Sandbox | Planned |
| 04 | [Costs](ejercicios/ejercicio-04-costos.md) | Price, free quota per wallet and dashboard balance | Sandbox and quote | Planned |
| 05 | [Funding by the entity](ejercicios/ejercicio-05-fondeo.md) | Paying with USDC on Base or by card | Sandbox and quote | Planned |
| 06 | [Registration and isolation](ejercicios/ejercicio-06-aislamiento.md) | What the server validates without keys and how entities are kept apart | Sandbox | Planned |
| 07 | [Reading and gateways](ejercicios/ejercicio-07-lectura-gateways.md) | Wayfinder, hash and cache | Sandbox | Planned |
| 08 | [SVG sanitizer](ejercicios/ejercicio-08-sanitizador-svg.md) | The template as untrusted code | No network | Planned |
| 09 | [Template with variables](ejercicios/ejercicio-09-plantilla-variables.md) | Variables, preview, PDF and verification states | No network | Planned |
| 10 | [Final mainnet test](ejercicios/ejercicio-10-mainnet.md) | **See the template in ArDrive** | Mainnet | Planned |
| 99 | [Closing](ejercicios/99-cierre.md) | Summary and decisions | – | Planned |

**Suggested route:** 00 → 01 → 02 → 03 → 04 → 05 → 06 → 07; 08 → 09 at any time; 10 and 99 last.

## Status

Exercises 00 and 01 have results (01 ran on 2026-12-02 in the sandbox: it accepts both Arweave and EVM signatures; the owner of an EVM signature is a hash of the public key, not the 0x address). The rest are only planned. Each exercise folder is created when it starts.

## Outside this lab

The engine, the back office, the product database, encryption of personal data, the verification-attempt policy, the list of authorized issuers (resolver or contract), a payment ramp of our own, key custody by the platform and the product web interface.
