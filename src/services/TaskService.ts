import apiClient from "../api/apiClient"
import type {
    ApiSuccessResponse,
    FormValues,
    Task,
    TaskPayload,
    TaskQueryParams,
    TasksListResponse,
} from "../interfaces"

type TaskMutationPayload = TaskPayload | Partial<TaskPayload> | FormValues

const TaskService = {
    fetchTasksWithMeta: async (
        params: TaskQueryParams = {}
    ): Promise<TasksListResponse> => {
        const res = await apiClient.get<TasksListResponse | Task[]>("/tasks", { params })

        if (Array.isArray(res.data)) {
            return { data: res.data }
        }

        return {
            data: res.data.data ?? [],
            meta: res.data.meta,
        }
    },

    fetchTask: async (id: Task["id"]): Promise<Task> => {
        const res = await apiClient.get<Task | ApiSuccessResponse<Task>>(`/tasks/${id}`)
        if ("data" in res.data && res.data.data !== undefined) {
            return res.data.data
        }
        return res.data as Task
    },

    createTask: async (payload: TaskMutationPayload): Promise<Task | null> => {
        const res = await apiClient.post<Task | ApiSuccessResponse<Task>>("/tasks", payload)
        if ("data" in res.data && res.data.data !== undefined) {
            return res.data.data
        }
        return (res.data as Task) ?? null
    },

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

    deleteTask: async (id: Task["id"]): Promise<void> => {
        await apiClient.delete(`/tasks/${id}`)
    },
}

export default TaskService