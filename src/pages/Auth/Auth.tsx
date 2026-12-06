import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router"

const TOKEN_KEY = "task-ms-token"

const Auth = () => {
    const navigate = useNavigate()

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