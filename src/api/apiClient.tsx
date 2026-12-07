import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import type { ApiError, LaravelValidationResponse } from "../interfaces"

/**
 * Base URL for the backend REST API.
 * Reads from the `VITE_API_BASE_URL` environment variable, falling back to local development server.
 */
const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1"

/**
 * Key used to store and retrieve the authentication bearer token in `localStorage`.
 */
const TOKEN_KEY = "task-ms-token"

/**
 * Public authentication endpoints that must not receive an `Authorization` header,
 * even if a stale token exists in `localStorage`.
 */
const IGNORE_AUTH_ROUTES = ["/login", "/register"]

/**
 * Pre-configured Axios client instance for communicating with the Laravel API.
 * Includes default JSON headers, request timeout, and global request/response interceptors.
 */
const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
})

/**
 * Request Interceptor:
 * Attaches the `Authorization: Bearer <token>` header to outgoing requests
 * unless the target URL matches one of {@link IGNORE_AUTH_ROUTES}.
 *
 * @param config - Internal Axios request configuration before dispatch.
 * @returns The updated request configuration.
 */
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem(TOKEN_KEY)
        const requestUrl = config.url ?? ""

        // Skip attaching the bearer token on public authentication routes
        const shouldAttachAuth = !IGNORE_AUTH_ROUTES.some((route) =>
            requestUrl.includes(route)
        )

        if (shouldAttachAuth && token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    /**
     * Handles errors occurring while setting up or dispatching the request.
     *
     * @param error - The Axios error encountered prior to receiving a response.
     * @returns A rejected promise with the original request error.
     */
    (error: AxiosError) => Promise.reject(error)
)

/**
 * Response Interceptor (Global Error Handling):
 * Passes through successful responses unchanged and normalizes HTTP error responses
 * into a standardized {@link ApiError} union structure.
 *
 * @param response - The fulfilled Axios response object.
 */
apiClient.interceptors.response.use(
    (response) => response,
    /**
     * Maps HTTP status codes and network failures into typed {@link ApiError} objects.
     *
     * @param error - Axios error containing the optional Laravel error payload.
     * @returns A rejected promise carrying a normalized {@link ApiError}.
     */
    (error: AxiosError<LaravelValidationResponse>) => {
        const status = error.response?.status

        switch (status) {
            case 401: {
                const requestUrl = error.config?.url ?? ""
                const isLoginRequest = requestUrl.includes("/login")
                const serverMessage = (
                    error.response?.data as { message?: string } | undefined
                )?.message

                // Preserve login failure feedback without clearing storage or forcing a redirect
                if (isLoginRequest) {
                    const authError: ApiError = {
                        type: "UNKNOWN",
                        message: serverMessage || "Invalid email or password.",
                    }
                    return Promise.reject(authError)
                }

                // For protected routes, treat 401 as session expiration and redirect to login
                localStorage.removeItem(TOKEN_KEY)
                if (window.location.pathname !== "/") {
                    window.location.href = "/"
                }
                const unauthorizedError: ApiError = {
                    type: "UNKNOWN",
                    message: "Unauthorized. Redirecting to login.",
                }
                return Promise.reject(unauthorizedError)
            }

            case 422: {
                // Field-level validation errors returned by Laravel FormRequest / Validator
                const validationError: ApiError = {
                    type: "VALIDATION",
                    errors: error.response?.data?.errors,
                    message: error.response?.data?.message ?? "Validation failed.",
                }
                return Promise.reject(validationError)
            }

            case 429: {
                // API rate limit exceeded
                const rateLimitError: ApiError = {
                    type: "TOO_MANY_REQUESTS",
                    message: "Too many requests. Please wait a moment.",
                }
                return Promise.reject(rateLimitError)
            }

            case 500: {
                // Unhandled server-side exception
                const serverError: ApiError = {
                    type: "SERVER_ERROR",
                    message: "Internal server error. Try again later.",
                }
                return Promise.reject(serverError)
            }

            default: {
                // Network failures, timeouts, or unhandled HTTP status codes
                const unknownError: ApiError = {
                    type: "UNKNOWN",
                    message: error.message || "Something went wrong.",
                }
                return Promise.reject(unknownError)
            }
        }
    }
)

export default apiClient