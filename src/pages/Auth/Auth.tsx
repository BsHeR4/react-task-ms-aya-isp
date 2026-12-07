import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router"

/**
 * Key used to check for an active authentication bearer token in `localStorage`.
 */
const TOKEN_KEY = "task-ms-token"

/**
 * Guest/authentication layout wrapper for routes such as sign-in and registration.
 * Redirects already authenticated users away from auth pages to `/tasks`,
 * and renders child route views inside a centered dark-theme container via `<Outlet />`.
 *
 * @returns The rendered authentication layout wrapper.
 */
const Auth = () => {
    const navigate = useNavigate()

    // Redirect authenticated users directly to the main tasks view
    useEffect(() => {
        const token = localStorage.getItem(TOKEN_KEY)
        if (token) {
            navigate("/tasks", { replace: true })
        }
    }, [navigate])

    return (
        <div className="h-screen bg-gray-900">
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <Outlet />
            </div>
        </div>
    )
}

export default Auth