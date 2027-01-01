import { z } from "zod";

// Tout ce qui vient du client est suspect : on décrit ce qui est accepté.
export const registerSchema = z.strictObject({
  username: z.string().trim().min(2, "2 caractères minimum").max(50, "50 caractères maximum"),
  // Nettoie l'adresse avant de vérifier son format.
  email: z.string().trim().toLowerCase().pipe(z.email("Adresse e-mail invalide")),
  // La longueur protège mieux que les symboles imposés ; le maximum évite les abus.
  password: z.string().min(12, "12 caractères minimum").max(128, "128 caractères maximum"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

// À la connexion, on n'impose pas de longueur minimale.
export const loginSchema = z.strictObject({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(128),
});
