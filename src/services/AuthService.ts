import apiClient from "../api/apiClient"
import type {
    ApiError,
    ApiSuccessResponse,
    AuthResponseData,
    FormValues,
    LoginPayload,
    RegisterPayload,
} from "../interfaces"

/**
 * Storage key used to persist the authenticated user's bearer token in `localStorage`.
 */
const TOKEN_KEY = "task-ms-token"

/**
 * Type guard that narrows an unknown caught value to a normalized {@link ApiError}.
 *
 * @param error - Value caught from an asynchronous operation or interceptor rejection.
 * @returns `true` if `error` matches the {@link ApiError} shape, otherwise `false`.
 */
export const isApiError = (error: unknown): error is ApiError => {
    return (
        typeof error === "object" &&
        error !== null &&
        "type" in error &&
        typeof (error as ApiError).type === "string"
    )
}

/**
 * Extracts a bearer token from API authentication responses that may place
 * `token` either at the top level or nested under `data`.
 *
 * @param responseData - Combined authentication response payload from the backend.
 * @returns The extracted token string if present, or `undefined`.
 */
const extractToken = (
    responseData: ApiSuccessResponse<AuthResponseData> & AuthResponseData
): string | undefined => {
    return responseData.token ?? responseData.data?.token
}

/**
 * Authentication service encapsulating login, registration, and logout requests
 * against the backend API along with `localStorage` token lifecycle management.
 */
const AuthService = {
    /**
     * Authenticates user credentials via `POST /login`, persists the returned token
     * in `localStorage`, and returns the token string.
     *
     * @param payload - Login credentials (`email` and `password`) or raw form values.
     * @returns A promise resolving to the received bearer token (or an empty string if absent).
     */
    login: async (payload: LoginPayload | FormValues): Promise<string> => {
        const res = await apiClient.post<
            ApiSuccessResponse<AuthResponseData> & AuthResponseData
        >("/login", payload)
        const token = extractToken(res.data)

        // Persist token immediately so subsequent authenticated requests include it
        if (token) {
            localStorage.setItem(TOKEN_KEY, token)
        }

        return token ?? ""
    },

    /**
     * Registers a new user account via `POST /register`, stores the returned token
     * in `localStorage`, and returns the token string.
     *
     * @param payload - Registration fields or raw form values submitted by the user.
     * @returns A promise resolving to the received bearer token (or an empty string if absent).
     */
    register: async (payload: RegisterPayload | FormValues): Promise<string> => {
        const res = await apiClient.post<
            ApiSuccessResponse<AuthResponseData> & AuthResponseData
        >("/register", payload)
        const token = extractToken(res.data)

        // Persist token immediately so subsequent authenticated requests include it
        if (token) {
            localStorage.setItem(TOKEN_KEY, token)
        }

        return token ?? ""
    },

    /**
     * Invalidates the active session via `POST /logout` and always clears the stored
     * token from `localStorage`, even if the server request fails or times out.
     *
     * @returns A promise that resolves once local session cleanup finishes.
     */
    logout: async (): Promise<void> => {
        try {
            await apiClient.post("/logout")
        } finally {
            // Ensure local token is cleared regardless of API response status
            localStorage.removeItem(TOKEN_KEY)
        }
    },
}

export default AuthService