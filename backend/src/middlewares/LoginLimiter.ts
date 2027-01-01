import { rateLimit } from "express-rate-limit";

/** Bloque les essais répétés (force brute). */
export class LoginLimiter {
  readonly handle = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    // Seuls les échecs sont comptés.
    skipSuccessfulRequests: true,
    message: { message: "Trop d'essais. Réessaie dans 15 minutes." },
  });
}
