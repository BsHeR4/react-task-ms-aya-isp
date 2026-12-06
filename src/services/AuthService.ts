import apiClient, { type ApiError } from "../api/apiClient"
import type {
    ApiSuccessResponse,
    AuthResponseData,
    FormValues,
    LoginPayload,
    RegisterPayload,
} from "../interfaces"

const TOKEN_KEY = "task-ms-token"

export const isApiError = (error: unknown): error is ApiError => {
    return (
        typeof error === "object" &&
        error !== null &&
        "type" in error &&
        typeof (error as ApiError).type === "string"
    )
}

const extractToken = (responseData: ApiSuccessResponse<AuthResponseData> & AuthResponseData): string | undefined => {
    return responseData.token ?? responseData.data?.token
}

const AuthService = {
    login: async (payload: LoginPayload | FormValues): Promise<string> => {
        const res = await apiClient.post<ApiSuccessResponse<AuthResponseData> & AuthResponseData>(
            "/login",
            payload
        )
        const token = extractToken(res.data)
        if (token) {
            localStorage.setItem(TOKEN_KEY, token)
        }
        return token ?? ""
    },

    register: async (payload: RegisterPayload | FormValues): Promise<string> => {
        const res = await apiClient.post<ApiSuccessResponse<AuthResponseData> & AuthResponseData>(
            "/register",
            payload
        )
        const token = extractToken(res.data)
        if (token) {
            localStorage.setItem(TOKEN_KEY, token)
        }
        return token ?? ""
    },

    logout: async (): Promise<void> => {
        try {
            await apiClient.post("/logout")
        } finally {
            localStorage.removeItem(TOKEN_KEY)
        }
    },
}

export default AuthService