import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import Nav from "./components/Nav/Nav"

const TOKEN_KEY = "task-ms-token"

function App() {
  const navigate = useNavigate()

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