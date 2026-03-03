import z from "zod";

export const pokemonSchema = z.object({
  name: z.string(),
  abilities: z.array(
    z.object({
      name: z.string(),
      abilityPoints: z.number(),
      stats: z.array(
        z.object({
          name: z.string(),
          value: z.number(),
        }),
      ),
    }),
  ),
});

export const pokemonUISchema = z.object({
  elements: z.array(pokemonSchema),
});
