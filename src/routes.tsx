import { createBrowserRouter } from "react-router-dom"
import Auth from "./pages/Auth/Auth"
import Register from "./pages/Auth/Register"
import SignIn from "./pages/Auth/SignIn"
import NotFound from "./pages/NotFound/NotFound"
import App from "./App"
import ListTasks from "./pages/Tasks/ListTasks"
import CreateTask from "./pages/Tasks/CreateTask"
import EditTask from "./pages/Tasks/EditTask"

/**
 * Browser router configuration defining public authentication routes,
 * protected task management routes, and a catch-all 404 fallback route.
 */
const routes = createBrowserRouter([
    {
        // Guest authentication layout and child auth views
        path: "/",
        element: <Auth />,
        children: [
            {
                path: "/",
                element: <SignIn />,
            },
            {
                path: "/register",
                element: <Register />,
            },
        ],
    },
    {
        // Protected tasks workspace shell and nested CRUD pages
        path: "/tasks",
        element: <App />,
        children: [
            {
                path: "",
                element: <ListTasks />,
            },
            {
                path: "create-task",
                element: <CreateTask />,
            },
            {
                path: "edit-task/:id",
                element: <EditTask />,
            },
        ],
    },
    {
        // Catch-all route for unmatched paths
        path: "*",
        element: <NotFound />,
    },
])

export default routes