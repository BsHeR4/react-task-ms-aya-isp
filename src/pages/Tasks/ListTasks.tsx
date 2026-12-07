import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import TaskService from "../../services/TaskService"
import TaskItem from "../../components/TaskItem/TaskItem"
import Input from "../../components/Input/Input"
import Pagination from "../../components/Pagination/Pagination"
import type {
    Task,
    TaskFilters,
    TaskPaginationMeta,
} from "../../interfaces"

/**
 * Tasks dashboard page component that displays a filterable, searchable,
 * and paginated list of tasks with creation, editing, and deletion controls.
 *
 * @returns The rendered tasks list page view.
 */
const ListTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([])
    const [filters, setFilters] = useState<TaskFilters>({
        search: "",
        status: "",
    })
    const [page, setPage] = useState<number>(1)
    const [meta, setMeta] = useState<TaskPaginationMeta>(null)
    const [loading, setLoading] = useState<boolean>(false)

    /**
     * Fetches paginated tasks from {@link TaskService.fetchTasksWithMeta} using the active
     * search query, status filter, and current page index, updating list items and pagination metadata.
     *
     * @returns A promise that resolves once fetching and state updates finish.
     */
    const loadTasks = useCallback(async (): Promise<void> => {
        try {
            setLoading(true)

            const res = await TaskService.fetchTasksWithMeta({
                ...filters,
                page,
            })

            setTasks(res.data)
            setMeta(res.meta ?? null)
        } catch (err: unknown) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }, [filters, page])

    // Debounce task fetches by 400ms to avoid firing a request on every keystroke
    useEffect(() => {
        const timeout = setTimeout(() => {
            void loadTasks()
        }, 400)

        return () => clearTimeout(timeout)
    }, [loadTasks])

    /**
     * Updates the search keyword filter and resets pagination back to page 1.
     *
     * @param value - New search string entered by the user.
     */
    const handleSearchChange = (value: string) => {
        setPage(1)
        setFilters((prev) => ({ ...prev, search: value }))
    }

    /**
     * Updates the task status filter and resets pagination back to page 1.
     *
     * @param value - Selected status filter value (`""`, `"done"`, `"pending"`, or `"in_progress"`).
     */
    const handleStatusChange = (value: string) => {
        setPage(1)
        setFilters((prev) => ({ ...prev, status: value }))
    }

    /**
     * Optimistically removes a deleted task from the currently rendered list state.
     *
     * @param id - Identifier of the task that was deleted.
     */
    const handleDeleteTask = (id: Task["id"]) => {
        setTasks((prev) => prev.filter((task) => task.id !== id))
    }

    return (
        <div className="white-spacing bg-gray-900">
            <div className="flex items-center justify-between">
                {/* Search and status filter controls */}
                <div className="flex items-center gap-9 pt-4">
                    <Input
                        id="search"
                        label=""
                        name="search"
                        type="text"
                        required={false}
                        placeholder="Search..."
                        value={filters.search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                    />

                    {/* Task workflow status dropdown */}
                    <select
                        id="status"
                        value={filters.status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="mt-2 block appearance-none rounded-lg border border-gray-600 bg-gray-700 p-2.5 text-sm text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                    >
                        <option value="">All</option>
                        <option value="done">Done</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In progress</option>
                    </select>
                </div>

                {/* Primary action link to the create-task route */}
                <Link
                    to="create-task"
                    className="self-end rounded-md bg-green-600 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                >
                    Create
                </Link>
            </div>

            {/* Tasks list or loading indicator */}
            {loading ? (
                <div className="flex h-screen items-center justify-center bg-gray-900">
                    <p className="text-center font-bold text-white">Loading ...</p>
                </div>
            ) : (
                <div>
                    <div className="divide-y divide-white/5">
                        {tasks.map((task) => (
                            <TaskItem
                                key={task.id}
                                id={task.id}
                                title={task.title}
                                description={task.description}
                                status={task.status}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </div>

                    {/* Render pagination controls only when multiple pages exist */}
                    {meta && meta.last_page > 1 && (
                        <Pagination
                            currentPage={meta.current_page}
                            lastPage={meta.last_page}
                            onPageChange={(p) => setPage(p)}
                            className="mt-6"
                        />
                    )}
                </div>
            )}
        </div>
    )
}

export default ListTasks