import { AxiosError } from "axios";
import { ApiProblemDetails } from "application/models/ApiProblemDetails";

/**
 * Normalizes any failed HTTP call into a single shape the presentation
 * layer can render, regardless of whether the backend replied with a
 * Problem(), a ValidationProblem(), the GlobalExceptionHandlingMiddleware
 * fallback, or the network simply dropped.
 */
export class ApiError extends Error {
  public readonly status?: number;
  public readonly details?: ApiProblemDetails;

  constructor(message: string, status?: number, details?: ApiProblemDetails) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }

  static fromAxiosError(error: AxiosError<ApiProblemDetails>): ApiError {
    const problem = error.response?.data;
    const message = ApiError.extractMessage(problem) ?? error.message ?? "Unexpected error.";
    return new ApiError(message, error.response?.status, problem);
  }

  private static extractMessage(problem?: ApiProblemDetails): string | undefined {
    if (!problem) return undefined;

    if (problem.errors) {
      const firstKey = Object.keys(problem.errors)[0];
      const firstMessage = firstKey ? problem.errors[firstKey]?.[0] : undefined;
      return firstMessage ?? problem.title;
    }

    return problem.detail ?? problem.title;
  }
}
