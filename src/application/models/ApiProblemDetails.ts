/**
 * RFC 7807 shape the backend returns on errors, either via
 * ApiController.Problem(...) / ValidationProblem(...) or the
 * GlobalExceptionHandlingMiddleware fallback.
 */
export interface ApiProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  errors?: Record<string, string[]>;
}
