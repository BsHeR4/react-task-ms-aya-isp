import { useState } from "react"
import { Link } from "react-router-dom"
import TaskService from "../../services/TaskService"
import type { TaskItemProps } from "../../interfaces"

/**
 * Displays a single task item row with its title, description, status badge,
 * edit navigation link, and guarded delete action.
 *
 * @param props - Task record fields (`id`, `title`, `description`, `status`) and post-deletion callback.
 * @returns The rendered task list row element.
 */
const TaskItem = ({ id, title, description, status, onDelete }: TaskItemProps) => {
    const [deleting, setDeleting] = useState<boolean>(false)

    /**
     * Deletes the task via {@link TaskService.deleteTask}, prevents concurrent
     * delete requests while active, and notifies the parent list via `onDelete`.
     *
     * @returns A promise that resolves once deletion and parent state sync finish.
     */
    const handleDelete = async (): Promise<void> => {
        if (deleting) return
        setDeleting(true)

        try {
            await TaskService.deleteTask(id)
            await onDelete(id)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <div className="flex justify-between gap-x-6 py-5">
            <div className="flex min-w-0 gap-x-4">
                <div className="min-w-0 flex-auto">
                    <p className="text-sm/6 font-semibold text-white">{title}</p>
                    <p className="mt-1 truncate text-xs/5 text-wrap text-gray-400">
                        {description}
                    </p>
                    <span className="inline-flex items-center rounded-md bg-gray-400/10 px-2 py-1 text-xs font-medium text-gray-400 inset-ring inset-ring-gray-400/20">
                        {status}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-2">
                {/* Navigate to the dedicated task editor route */}
                <Link
                    to={`edit-task/${id}`}
                    className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                    Edit
                </Link>

                {/* Delete button disabled during in-flight deletion to avoid duplicate calls */}
                <button
                    type="button"
                    disabled={deleting}
                    onClick={handleDelete}
                    className="flex cursor-pointer justify-center rounded-md bg-red-700 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {deleting ? "Deleting..." : "Delete"}
                </button>
            </div>
        </div>
    )
}

export default TaskItem