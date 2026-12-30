// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { z } from 'zod';

type WithoutDefault<T extends z.core.$ZodType> =
  T extends z.ZodDefault<infer Inner> ? Inner : T extends z.ZodPrefault<infer Inner> ? Inner : T;

export type PatchShape<Shape extends z.core.$ZodShape> = {
  [Key in keyof Shape]: z.ZodOptional<WithoutDefault<Shape[Key]>>;
};

/**
 * Schéma pre PATCH: všetky polia voliteľné a BEZ predvolených hodnôt.
 *
 * Prečo nie `.partial()`: od Zod 4 sa `.default()` uplatní aj na chýbajúcom
 * voliteľnom poli. PATCH s jediným poľom by tak ostatné polia v databáze
 * potichu prepísal predvolenými hodnotami.
 */
export function toPatchSchema<Shape extends z.core.$ZodShape>(
  schema: z.ZodObject<Shape>,
): z.ZodObject<PatchShape<Shape>> {
  const shape: Record<string, z.core.$ZodType> = {};
  for (const [key, field] of Object.entries(schema.shape)) {
    const hasDefault = field instanceof z.ZodDefault || field instanceof z.ZodPrefault;
    shape[key] = z.optional(hasDefault ? field.unwrap() : field);
  }
  return z.object(shape) as unknown as z.ZodObject<PatchShape<Shape>>;
}
