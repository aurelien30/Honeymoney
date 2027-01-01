import type { PublicUser } from "../services/AuthService.js";

/** Vue : liste explicitement les champs envoyés au client. */
export class UserView {
  render({ id, username, email }: PublicUser) {
    return { id, username, email };
  }
}
