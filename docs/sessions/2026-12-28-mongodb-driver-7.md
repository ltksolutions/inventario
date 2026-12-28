<!--
SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
SPDX-License-Identifier: CC-BY-4.0
-->

# Session 2026-12-28 — ovládač MongoDB 7.10.1

Bezpečnostná aktualizácia balíka `mongodb` v `apps/api` z 6.21.0 na 7.10.1.
Staršia vetva 6 opravu nedostala, preto ide o prechod na hlavnú verziu 7.
Nahrádza Dependabotov návrh na 7.9.0.

## Zmena v kóde

V ovládači 7 už typ `FindOptions` nie je generický. V šiestich súboroch `*.repository.ts`
(`asset-conditions`, `assets`, `categories`, `locations`, `organisations`,
`users`) sa `FindOptions<T>['sort']` zmenilo na `FindOptions['sort']`.
Typ triedenia ostáva rovnaký, správanie sa nemení.

## Overenie

- `pnpm typecheck`: pred úpravou 7 chýb (všetky `FindOptions`), po nej 0.
- `pnpm lint`, `format:check` a `build` prešli.
- Testy: api 1135 prešlo a 2 preskočené, shared-types 127, web 8.
- `openapi:export:offline` nezmenil `openapi.json`.
- Zostavené API sa lokálne spustilo proti MongoDB 8.2 a `/health/ready`
  vrátilo `mongo: ok`.
- Neoverené: beh proti Atlasu a obrazovky po prihlásení.

## Nefungovalo / zamietnuté

- Verzia 8.0.0 ovládača: je najnovšia, ale ide o ďalšiu hlavnú verziu.
  Oprava je už vo vetve 7, väčší skok nie je potrebný.
