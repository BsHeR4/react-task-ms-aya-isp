import { createBrowserRouter } from "react-router-dom"
import Auth from "./pages/Auth/Auth"
import Register from "./pages/Auth/Register"

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Auth />,
        children: [
            {
                path: '/register',
                element: <Register />
            },
        ]
    },
])

export default routes