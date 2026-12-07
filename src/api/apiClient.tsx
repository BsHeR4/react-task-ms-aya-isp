import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import type { ApiError, LaravelValidationResponse } from "../interfaces"

const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1"

const TOKEN_KEY = "task-ms-token"
const IGNORE_AUTH_ROUTES = ["/login", "/register"]

const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
})

// =====================================================
// Request Interceptor
// =====================================================
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem(TOKEN_KEY)
        const requestUrl = config.url ?? ""

        const shouldAttachAuth = !IGNORE_AUTH_ROUTES.some((route) =>
            requestUrl.includes(route)
        )

        if (shouldAttachAuth && token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error: AxiosError) => Promise.reject(error)
)

// =====================================================
// Response Interceptor (Global Error Handling)
// =====================================================
apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<LaravelValidationResponse>) => {
        const status = error.response?.status

        switch (status) {
            case 401: {
                const requestUrl = error.config?.url ?? ""
                const isLoginRequest = requestUrl.includes("/login")
                const serverMessage =
                    (error.response?.data as { message?: string } | undefined)?.message

                if (isLoginRequest) {
                    const authError: ApiError = {
                        type: "UNKNOWN",
                        message: serverMessage || "Invalid email or password.",
                    }
                    return Promise.reject(authError)
                }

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
                const validationError: ApiError = {
                    type: "VALIDATION",
                    errors: error.response?.data?.errors,
                    message: error.response?.data?.message ?? "Validation failed.",
                }
                return Promise.reject(validationError)
            }

            case 429: {
                const rateLimitError: ApiError = {
                    type: "TOO_MANY_REQUESTS",
                    message: "Too many requests. Please wait a moment.",
                }
                return Promise.reject(rateLimitError)
            }

            case 500: {
                const serverError: ApiError = {
                    type: "SERVER_ERROR",
                    message: "Internal server error. Try again later.",
                }
                return Promise.reject(serverError)
            }

            default: {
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