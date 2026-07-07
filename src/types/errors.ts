export class EnvGuardError extends Error {
  public readonly errors: { key: string; message: string }[];

  constructor(message: string, errors: { key: string; message: string }[] = []) {
    super(message);
    this.name = "EnvGuardError";
    this.errors = errors;
  }
}
