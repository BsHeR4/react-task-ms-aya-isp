import type React from "react"

/**
 * Supported HTML form control types, allowing literal input kinds while preserving
 * autocomplete for custom or extended input types.
 */
export type FormInputType = "text" | "email" | "password" | "number" | "textarea" | (string & {})

/**
 * Key-value map of submitted form field names to their string values.
 */
export type FormValues = Record<string, string>

/**
 * Change event type emitted by standard text inputs and multi-line textareas.
 */
export type InputChangeEvent = React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement
>

/**
 * Field-level validation error map returned by the backend (e.g., Laravel validation responses),
 * associating each field name with an array of error messages.
 */
export type ValidationErrors = Record<string, string[]>

/**
 * Normalized API error union produced by the HTTP client interceptor layer.
 */
export type ApiError =
    | { type: "VALIDATION"; errors?: ValidationErrors; message?: string }
    | { type: "TOO_MANY_REQUESTS"; message: string }
    | { type: "SERVER_ERROR"; message: string }
    | { type: "UNKNOWN"; message: string }

/**
 * Workflow status values for a task item, with fallback string support for custom statuses.
 */
export type TaskStatus = "pending" | "in_progress" | "done" | (string & {})

/**
 * Allowed field names for task creation forms.
 */
export type TaskCreationFieldName = "title" | "description"

/**
 * Allowed field names for user sign-in forms.
 */
export type SignInFieldName = "email" | "password"

/**
 * Props accepted by the reusable {@link Input} form field component.
 */
export interface InputProps {
    /** Unique HTML `id` linking the `<label>` and form control. */
    id: string
    /** Visible label text rendered above the control. */
    label: string
    /** Field name submitted in form data. */
    name: string
    /** Control type determining whether an `<input>` or `<textarea>` is rendered. */
    type: FormInputType
    /** Whether the field is required before submission (`true` by default). */
    required?: boolean
    /** Placeholder text shown when the field is empty. */
    placeholder?: string
    /** Controlled current string value of the field. */
    value?: string
    /** Optional change callback invoked when the control value updates. */
    onChange?: (event: InputChangeEvent) => void
}

/**
 * Props accepted by the generic {@link Form} container component.
 */
export interface FormProps {
    /** Ordered list of input field definitions to render inside the form. */
    inputs: Array<InputProps>
    /** Text label displayed on the form submit button. */
    submitTitle: string
    /** Callback invoked with collected field values upon form submission. */
    dataHandle: (values: FormValues) => void | Promise<void>
    /** Optional additional JSX controls (such as custom selects) rendered within the form. */
    children?: React.ReactNode
}

/**
 * Payload sent to the authentication login endpoint.
 */
export interface LoginPayload {
    /** User account email address. */
    email: string
    /** User account password. */
    password: string
}

/**
 * Payload sent to the account registration endpoint.
 */
export interface RegisterPayload {
    /** Full display name of the registering user. */
    name: string
    /** Email address for the new account. */
    email: string
    /** Chosen account password. */
    password: string
    /** Optional password confirmation field required by some backends. */
    password_confirmation?: string
}

/**
 * Authentication response payload containing the bearer token and optional user profile metadata.
 */
export interface AuthResponseData {
    /** Bearer access token issued by the backend. */
    token: string
    /** Authenticated user details when returned alongside the token. */
    user?: {
        id: number | string
        name: string
        email: string
    }
}

/**
 * Generic API success envelope supporting top-level or nested `data` and `token` fields.
 *
 * @typeParam T - Type of the nested response payload under `data`.
 */
export interface ApiSuccessResponse<T> {
    /** Wrapped resource or response payload. */
    data?: T
    /** Optional bearer token returned at the response root. */
    token?: string
    /** Optional human-readable status or confirmation message. */
    message?: string
}

/**
 * Standard validation error payload structure returned on HTTP `422` responses.
 */
export interface LaravelValidationResponse {
    /** Summary error message returned by the server. */
    message?: string
    /** Map of field names to arrays of validation error strings. */
    errors?: ValidationErrors
}

/**
 * Core task entity model representing a single task record.
 */
export interface Task {
    /** Unique identifier of the task. */
    id: number | string
    /** Short summary title of the task. */
    title: string
    /** Detailed description or notes for the task. */
    description: string
    /** Current lifecycle status of the task. */
    status: TaskStatus
}

/**
 * Props accepted by {@link TaskItem}, extending {@link Task} with a deletion callback.
 */
export interface TaskItemProps extends Task {
    /** Callback invoked after a task is deleted so parent state can update. */
    onDelete: (id: Task["id"]) => void | Promise<void>
}

/**
 * Request body payload used when creating or updating a task.
 */
export interface TaskPayload {
    /** Task title. */
    title: string
    /** Task description. */
    description: string
    /** Optional task status (defaults on creation or preserves existing value on update). */
    status?: TaskStatus
}

/**
 * Query parameters supported when listing or filtering tasks from the backend.
 */
export interface TaskQueryParams {
    /** 1-based page number for paginated results. */
    page?: number
    /** Search keyword matching task fields. */
    search?: string
    /** Status filter applied to returned tasks. */
    status?: TaskStatus
    /** Additional dynamic query parameters. */
    [key: string]: string | number | boolean | undefined
}

/**
 * Props accepted by the {@link Pagination} component.
 */
export interface PaginationProps {
    /** Currently active 1-based page number. */
    currentPage: number
    /** Total number of pages available. */
    lastPage: number
    /** Callback invoked when the user selects a valid target page. */
    onPageChange: (page: number) => void | Promise<void>
    /** Optional extra CSS classes applied to the root `<nav>` element. */
    className?: string
}

/**
 * Pagination metadata describing page position and total record counts.
 */
export interface TaskPaginationMeta {
    /** Active page index. */
    current_page: number
    /** Final page index. */
    last_page: number
    /** Number of items per page. */
    per_page?: number
    /** Total number of tasks across all pages. */
    total?: number
}

/**
 * Normalized response structure returned when fetching a collection of tasks.
 */
export interface TasksListResponse {
    /** Array of task items for the current view or page. */
    data: Task[]
    /** Optional pagination metadata when paginated by the backend. */
    meta?: TaskPaginationMeta
}

/**
 * Filter state used on the tasks list view before passing query parameters to the service.
 */
export interface TaskFilters {
    /** Search input string. */
    search: string
    /** Selected status filter string. */
    status: string
}

/**
 * Input configuration shape for task creation fields with strongly typed field names.
 */
export interface TaskCreationInputConfig extends Omit<InputProps, "name"> {
    /** Restricted field name for task creation inputs. */
    name: TaskCreationFieldName
}

/**
 * Input configuration shape for sign-in fields with strongly typed field names.
 */
export interface SignInInputConfig extends Omit<InputProps, "name"> {
    /** Restricted field name for sign-in inputs. */
    name: SignInFieldName
}