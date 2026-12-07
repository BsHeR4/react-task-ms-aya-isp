import apiClient from "../api/apiClient"
import type {
    ApiSuccessResponse,
    FormValues,
    Task,
    TaskPayload,
    TaskQueryParams,
    TasksListResponse,
} from "../interfaces"

/**
 * Union type representing accepted payloads for creating or updating a task,
 * covering full/partial typed payloads as well as raw dynamic form values.
 */
type TaskMutationPayload = TaskPayload | Partial<TaskPayload> | FormValues

/**
 * Task resource service encapsulating CRUD operations, filtering/pagination queries,
 * and response shape normalization against the `/tasks` REST endpoints.
 */
const TaskService = {
    /**
     * Fetches a list of tasks with optional search, status, and pagination query parameters,
     * normalizing both raw array responses and paginated `{ data, meta }` responses.
     *
     * @param params - Optional query parameters (`search`, `status`, `page`, etc.).
     * @returns A promise resolving to a normalized {@link TasksListResponse}.
     */
    fetchTasksWithMeta: async (
        params: TaskQueryParams = {}
    ): Promise<TasksListResponse> => {
        const res = await apiClient.get<TasksListResponse | Task[]>("/tasks", { params })

        // Support endpoints that return a bare array without pagination metadata
        if (Array.isArray(res.data)) {
            return { data: res.data }
        }

        return {
            data: res.data.data ?? [],
            meta: res.data.meta,
        }
    },

    /**
     * Fetches a single task record by identifier, unwrapping `res.data.data`
     * when the API wraps the resource inside a standard success envelope.
     *
     * @param id - Unique identifier of the task to retrieve.
     * @returns A promise resolving to the fetched {@link Task}.
     */
    fetchTask: async (id: Task["id"]): Promise<Task> => {
        const res = await apiClient.get<Task | ApiSuccessResponse<Task>>(`/tasks/${id}`)
        if ("data" in res.data && res.data.data !== undefined) {
            return res.data.data
        }
        return res.data as Task
    },

    /**
     * Creates a new task via `POST /tasks` and returns the created task entity if present.
     *
     * @param payload - Task fields or form values used to create the task.
     * @returns A promise resolving to the created {@link Task}, or `null` if empty.
     */
    createTask: async (payload: TaskMutationPayload): Promise<Task | null> => {
        const res = await apiClient.post<Task | ApiSuccessResponse<Task>>("/tasks", payload)
        if ("data" in res.data && res.data.data !== undefined) {
            return res.data.data
        }
        return (res.data as Task) ?? null
    },

    /**
     * Updates an existing task via `PUT /tasks/:id` and returns the updated task entity if present.
     *
     * @param id - Unique identifier of the task to update.
     * @param payload - Updated task fields or partial/form values.
     * @returns A promise resolving to the updated {@link Task}, or `null` if empty.
     */
    updateTask: async (
        id: Task["id"],
        payload: TaskMutationPayload
    ): Promise<Task | null> => {
        const res = await apiClient.put<Task | ApiSuccessResponse<Task>>(`/tasks/${id}`, payload)
        if ("data" in res.data && res.data.data !== undefined) {
            return res.data.data
        }
        return (res.data as Task) ?? null
    },

    /**
     * Deletes a task permanently by identifier via `DELETE /tasks/:id`.
     *
     * @param id - Unique identifier of the task to delete.
     * @returns A promise that resolves once the deletion request completes.
     */
    deleteTask: async (id: Task["id"]): Promise<void> => {
        await apiClient.delete(`/tasks/${id}`)
    },
}

export default TaskService