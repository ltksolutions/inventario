<!--
SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
SPDX-License-Identifier: CC-BY-4.0
-->

# Session 2026-12-29 — nepriame závislosti

Spoločná bezpečnostná aktualizácia knižníc, ktoré si projekt neberie priamo.
Kód sa nemení.

| Balík                     | Z                    | Na                   |
| ------------------------- | -------------------- | -------------------- |
| `brace-expansion`         | 1.1.14, 2.1.0, 5.0.9 | 1.1.22, 2.1.8, 5.1.6 |
| `cross-spawn`             | 7.0.6                | 7.1.2                |
| `dompurify`               | 3.4.3                | 3.5.2                |
| `es-toolkit`              | 1.46.1               | 1.54.0               |
| `fast-copy`               | 4.0.3                | 4.3.6                |
| `follow-redirects`        | 1.16.0               | 1.16.3               |
| `glob`                    | 13.0.6               | 13.0.7               |
| `ip-address`              | 10.7.0               | 10.7.8               |
| `js-yaml`                 | 4.1.1                | 4.3.3                |
| `mermaid`                 | 11.15.0              | 11.17.2              |
| `parse5`                  | 7.3.0                | 8.1.1                |
| `postcss`                 | 8.4.31, 8.5.26       | 8.5.35               |
| `postcss-selector-parser` | 6.1.2                | 6.1.6                |
| `source-map-js`           | 1.2.1, 1.3.0         | 1.3.0                |
| `undici`                  | 6.28.0               | 6.29.2               |

## Overrides

Dva balíky majú rodiča s presne zapísanou verziou, preto sú v `package.json`
pravidlá `pnpm.overrides`: `next>postcss` a `@redocly/openapi-core>js-yaml`.
Pri aktualizácii rodiča treba overiť, či sú ešte potrebné.

## Čo ostáva

`zod`, `vitest`, `vite`, `tinypool`, `esbuild` a `katex` potrebujú novú hlavnú
verziu alebo zmenu rodiča. `elliptic` opravenú verziu nemá.

## Overenie

- `pnpm typecheck`, `lint`, `format:check` a `build` prešli.
- Testy: api 1135 prešlo a 2 preskočené, shared-types 127, web 8.
- Predgenerované stránky a štýly `apps/web` a `apps/docs` sú pred zmenou a po
  nej zhodné.
- Neoverené: beh v produkcii vrátane nahrávania súborov.
