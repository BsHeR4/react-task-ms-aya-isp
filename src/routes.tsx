import { createBrowserRouter } from "react-router-dom"
import Auth from "./pages/Auth/Auth"
import Register from "./pages/Auth/Register"
import SignIn from "./pages/Auth/SignIn"
import NotFound from "./pages/NotFound/NotFound"

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Auth />,
        children: [
            {
                path: '/',
                element: <SignIn />
            },
            {
                path: '/register',
                element: <Register />
            },
        ]
    },
    {
        path: '*',
        element: <NotFound />
    }
])

export default routes