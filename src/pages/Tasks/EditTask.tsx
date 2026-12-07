import { useCallback, useEffect, useMemo, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import Form from "../../components/Form/Form"
import TaskService from "../../services/TaskService"
import { isApiError } from "../../services/AuthService"
import type {
    FormValues,
    InputProps,
    TaskPayload,
    TaskStatus,
    ValidationErrors,
} from "../../interfaces"

/**
 * Local state shape holding editable task fields loaded from the API.
 */
interface EditTaskFormData {
    title: string
    description: string
    status: TaskStatus
}

/**
 * Page component for editing an existing task by route `id`.
 * Fetches initial task details on mount, renders a pre-populated {@link Form}
 * with a task status selector, submits updates via {@link TaskService.updateTask},
 * and displays validation or API errors.
 *
 * @returns The rendered edit-task page view.
 */
const EditTask = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()

    const [data, setData] = useState<EditTaskFormData>({
        title: "",
        description: "",
        status: "pending",
    })

    const [loadingData, setLoadingData] = useState<boolean>(true)
    const [updating, setUpdating] = useState<boolean>(false)
    const [errors, setErrors] = useState<ValidationErrors>({})

    /**
     * Fetches the target task record from {@link TaskService.fetchTask} and
     * hydrates local form state with fallback defaults.
     *
     * @returns A promise that resolves once loading finishes.
     */
    const loadTask = useCallback(async (): Promise<void> => {
        if (!id) {
            setLoadingData(false)
            return
        }

        try {
            setLoadingData(true)
            const task = await TaskService.fetchTask(id)
            setData({
                title: task.title ?? "",
                description: task.description ?? "",
                status: task.status ?? "pending",
            })
        } catch (err: unknown) {
            console.error(err)
        } finally {
            setLoadingData(false)
        }
    }, [id])

    // Load initial task data whenever the route `id` changes
    useEffect(() => {
        void loadTask()
    }, [loadTask])

    /**
     * Sends updated task fields and the selected `status` to {@link TaskService.updateTask},
     * handles validation or API errors, and navigates back to `/tasks` on success.
     *
     * @param formValues - Updated field values emitted by {@link Form}.
     * @returns A promise that resolves once the update request completes.
     */
    const handleUpdateTask = async (formValues: FormValues): Promise<void> => {
        if (!id) return

        setUpdating(true)
        setErrors({})

        try {
            const payload: TaskPayload = {
                title: formValues.title ?? data.title,
                description: formValues.description ?? data.description,
                status: data.status,
            }

            await TaskService.updateTask(id, payload)
            navigate("/tasks")
        } catch (err: unknown) {
            if (isApiError(err)) {
                if (err.type === "VALIDATION") {
                    setErrors(err.errors ?? {})
                } else if (err.type === "TOO_MANY_REQUESTS") {
                    alert(err.message)
                } else {
                    alert(err.message)
                }
            } else if (err instanceof Error) {
                alert(err.message)
            } else {
                alert("Something went wrong.")
            }
        } finally {
            setUpdating(false)
        }
    }

    /**
     * Memoized input descriptors passed into {@link Form} so controlled defaults
     * stay synchronized with loaded task values without unnecessary re-creation.
     */
    const inputs: InputProps[] = useMemo(
        () => [
            {
                id: "title",
                label: "Title",
                name: "title",
                type: "text",
                value: data.title,
            },
            {
                id: "description",
                label: "Description",
                name: "description",
                type: "textarea",
                value: data.description,
            },
        ],
        [data.title, data.description]
    )

    if (loadingData) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-900">
                <p className="text-center font-bold text-white">Loading ...</p>
            </div>
        )
    }

    return (
        <div className="white-spacing h-[calc(100vh-76.8px)]">
            {/* Breadcrumb and back navigation header */}
            <div className="flex justify-between pb-20 pt-10 font-semibold text-white">
                <div>
                    <Link to="/tasks">Tasks</Link> / Edit Task
                </div>
                <Link
                    to="/tasks"
                    className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                    Back
                </Link>
            </div>

            {/* Render first validation error per invalid field returned by the API */}
            {Object.keys(errors).length > 0 && (
                <ul className="mb-3 mt-4 text-red-400">
                    {Object.entries(errors).map(([key, messages]) => (
                        <li key={key}>{messages[0]}</li>
                    ))}
                </ul>
            )}

            <Form
                inputs={inputs}
                submitTitle={updating ? "Updating ..." : "Update"}
                dataHandle={handleUpdateTask}
            >
                {/* Task workflow status selector */}
                <select
                    id="status"
                    name="status"
                    value={data.status}
                    onChange={(e) =>
                        setData((prev) => ({
                            ...prev,
                            status: e.target.value as TaskStatus,
                        }))
                    }
                    className="mt-2 block w-full appearance-none rounded-lg border border-gray-600 bg-gray-700 p-2.5 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                >
                    <option value="done">Done</option>
                    <option value="pending">Pending</option>
                    <option value="in_progress">In progress</option>
                </select>
            </Form>
        </div>
    )
}

export default EditTask