import type React from "react"

export type FormInputType = "text" | "email" | "password" | "number" | "textarea" | (string & {})

export type FormValues = Record<string, string>

export type InputChangeEvent = React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement
>

export type ValidationErrors = Record<string, string[]>

export type ApiError =
    | { type: "VALIDATION"; errors?: ValidationErrors; message?: string }
    | { type: "TOO_MANY_REQUESTS"; message: string }
    | { type: "SERVER_ERROR"; message: string }
    | { type: "UNKNOWN"; message: string }

export interface InputProps {
    id: string
    label: string
    name: string
    type: FormInputType
    required?: boolean
    placeholder?: string
    value?: string
    onChange?: (event: InputChangeEvent) => void
}

export interface FormProps {
    inputs: Array<InputProps>
    submitTitle: string
    dataHandle: (values: FormValues) => void | Promise<void>
    children?: React.ReactNode
}

export interface LoginPayload {
    email: string
    password: string
}

export interface RegisterPayload {
    name: string
    email: string
    password: string
    password_confirmation?: string
}

export interface AuthResponseData {
    token: string
    user?: {
        id: number | string
        name: string
        email: string
    }
}

export interface ApiSuccessResponse<T> {
    data?: T
    token?: string
    message?: string
}

export interface LaravelValidationResponse {
    message?: string
    errors?: ValidationErrors
}