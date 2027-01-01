import { createHash, randomBytes } from "node:crypto";
import type { PublicUser } from "./AuthService.js";

export interface SessionStore {
  create(userId: string, tokenHash: string, expiresAt: Date): Promise<void>;
  findUser(tokenHash: string): Promise<PublicUser | null>;
  delete(tokenHash: string): Promise<void>;
}

const DURATION_MS = 8 * 60 * 60 * 1000; // 8 heures

/** Service : cycle de vie des jetons. */
export class SessionService {
  constructor(private readonly sessions: SessionStore) {}

  async open(userId: string): Promise<string> {
    // 32 octets aléatoires : impossible à deviner.
    const token = randomBytes(32).toString("base64url");
    await this.sessions.create(userId, this.hash(token), new Date(Date.now() + DURATION_MS));
    return token;
  }

  resolve(token: string) {
    return this.sessions.findUser(this.hash(token));
  }

  close(token: string) {
    return this.sessions.delete(this.hash(token));
  }

  // SHA-256 suffit ici, car le jeton est long et aléatoire.
  private hash(token: string): string {
    return createHash("sha256").update(token).digest("hex");
  }
}
