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

export type TaskStatus = "pending" | "in_progress" | "done" | (string & {})

export type TaskCreationFieldName = "title" | "description"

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

export interface Task {
    id: number | string
    title: string
    description: string
    status: TaskStatus
}

export interface TaskItemProps extends Task {
    onDelete: (id: Task["id"]) => void | Promise<void>
}

export interface TaskPayload {
    title: string
    description: string
    status?: TaskStatus
}

export interface TaskQueryParams {
    page?: number
    search?: string
    status?: TaskStatus
    [key: string]: string | number | boolean | undefined
}

export interface PaginationProps {
    currentPage: number
    lastPage: number
    onPageChange: (page: number) => void | Promise<void>
    className?: string
}

export interface TaskPaginationMeta {
    current_page: number
    last_page: number
    per_page?: number
    total?: number
}

export interface TasksListResponse {
    data: Task[]
    meta?: TaskPaginationMeta
}

export interface TaskFilters {
    search: string
    status: string
}

export interface TaskCreationInputConfig extends Omit<InputProps, "name"> {
    name: TaskCreationFieldName
}