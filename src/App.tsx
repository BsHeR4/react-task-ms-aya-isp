import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import Nav from "./components/Nav/Nav"

/**
 * Storage key used to verify the presence of an authentication token in `localStorage`.
 */
const TOKEN_KEY = "task-ms-token"

/**
 * Protected application shell component for authenticated routes.
 * Guard-checks the stored authentication token on mount and redirects unauthenticated
 * users to `/`, while rendering the top navigation bar and nested child routes via `<Outlet />`.
 *
 * @returns The rendered authenticated application layout.
 */
function App() {
  const navigate = useNavigate()

  // Redirect unauthenticated visitors back to the sign-in route
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      navigate("/", { replace: true })
    }
  }, [navigate])

  return (
    <div className="h-screen bg-gray-900">
      <Nav />
      <div>
        <Outlet />
      </div>
    </div>
  )
}

export default App