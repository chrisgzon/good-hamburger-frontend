/**
 * Represents a business-rule violation raised inside the domain layer,
 * as opposed to a transport-level failure (see ApiError in application/services).
 */
export class DomainError extends Error {
  public readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "DomainError";
    this.code = code;
  }
}
