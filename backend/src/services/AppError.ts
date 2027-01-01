/** Erreur prévue, dont le message peut être montré à l'utilisateur. */
export class AppError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}
