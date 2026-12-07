import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Form from "../../components/Form/Form"
import TaskService from "../../services/TaskService"
import { isApiError } from "../../services/AuthService"
import inputs from "../../consts/TaskCreationInputs"
import type { FormValues, ValidationErrors } from "../../interfaces"

/**
 * Page component for creating a new task.
 * Renders the task creation form, submits payloads via {@link TaskService.createTask},
 * surfaces field validation or API errors, and navigates back to `/tasks` on success.
 *
 * @returns The rendered create-task page view.
 */
const CreateTask = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState<boolean>(false)
    const [errors, setErrors] = useState<ValidationErrors>({})

    /**
     * Submits new task form values to the backend API, normalizes validation
     * or unexpected errors, and redirects to `/tasks` upon creation.
     *
     * @param data - Task field values submitted from {@link Form}.
     * @returns A promise that resolves once the creation request completes.
     */
    const handleCreateTask = async (data: FormValues): Promise<void> => {
        setLoading(true)
        setErrors({})

        try {
            await TaskService.createTask(data)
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
            setLoading(false)
        }
    }

    return (
        <div className="white-spacing h-[calc(100vh-76.8px)]">
            {/* Breadcrumb and back navigation header */}
            <div className="flex justify-between pb-20 pt-10 font-semibold text-white">
                <div>
                    <Link to="/tasks">Tasks</Link> / Create Task
                </div>
                <Link
                    to="/tasks"
                    className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                    Back
                </Link>
            </div>

            {/* Render first validation message per field returned by the API */}
            {Object.keys(errors).length > 0 && (
                <ul className="mb-3 mt-4 text-red-400">
                    {Object.entries(errors).map(([key, messages]) => (
                        <li key={key}>{messages[0]}</li>
                    ))}
                </ul>
            )}

            <Form
                inputs={inputs}
                submitTitle={loading ? "Creating ..." : "Create"}
                dataHandle={handleCreateTask}
            />
        </div>
    )
}

export default CreateTask