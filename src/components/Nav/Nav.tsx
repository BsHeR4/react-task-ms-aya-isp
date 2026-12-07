import { useState } from "react"
import { useNavigate } from "react-router-dom"
import AuthService from "../../services/AuthService"

/**
 * Top navigation bar component displaying the application brand title
 * and an authenticated logout button with loading state protection.
 *
 * @returns The rendered `<nav>` header element.
 */
const Nav = () => {
    const navigate = useNavigate()
    const [loggingOut, setLoggingOut] = useState<boolean>(false)

    /**
     * Triggers user logout via {@link AuthService.logout}, prevents duplicate
     * submissions while a request is in flight, and redirects to the sign-in route.
     *
     * @returns A promise that resolves once the logout flow completes.
     */
    const handleLogout = async (): Promise<void> => {
        if (loggingOut) return
        setLoggingOut(true)

        try {
            await AuthService.logout()
            navigate("/", { replace: true })
        } finally {
            setLoggingOut(false)
        }
    }

    return (
        <nav className="white-spacing relative flex items-center justify-between border-b border-gray-700 bg-gray-800 py-5 text-white after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
            <h1 className="text-2xl font-bold">Task-ms</h1>

            <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loggingOut ? "Logging out..." : "Logout"}
            </button>
        </nav>
    )
}

export default Nav