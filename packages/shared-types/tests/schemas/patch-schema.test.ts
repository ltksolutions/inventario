// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import * as schemas from '../../src/schemas/index.js';
import { toPatchSchema } from '../../src/schemas/patch-schema.js';

describe('toPatchSchema', () => {
  const schema = toPatchSchema(
    z.object({
      name: z.string().min(1),
      color: z.string().nullable().default(null),
      isActive: z.boolean().default(true),
      options: z.object({ push: z.boolean().default(false) }).prefault({}),
    }),
  );

  it('chýbajúce polia nedoplní predvolenými hodnotami', () => {
    expect(schema.parse({})).toEqual({});
    expect(schema.parse({ name: 'Nový názov' })).toEqual({ name: 'Nový názov' });
  });

  it('poslané hodnoty zachová a overí', () => {
    expect(schema.parse({ color: null, isActive: false })).toEqual({
      color: null,
      isActive: false,
    });
    expect(schema.safeParse({ name: '' }).success).toBe(false);
  });
});

describe('Update schémy nedopĺňajú nezadané polia', () => {
  const updateSchemas = Object.entries(schemas).filter(([name]) => /^Update.*Schema$/.test(name));

  it('pokrýva všetky Update schémy', () => {
    expect(updateSchemas.length).toBeGreaterThanOrEqual(7);
  });

  it.each(updateSchemas)('%s', (_name, schema) => {
    expect((schema as z.ZodType).parse({})).toEqual({});
  });
});
