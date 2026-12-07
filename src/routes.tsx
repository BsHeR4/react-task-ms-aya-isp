import { createBrowserRouter } from "react-router-dom"
import Auth from "./pages/Auth/Auth"
import Register from "./pages/Auth/Register"
import SignIn from "./pages/Auth/SignIn"
import NotFound from "./pages/NotFound/NotFound"
import App from "./App"
import ListTasks from "./pages/Tasks/ListTasks"
import CreateTask from "./pages/Tasks/CreateTask"
import EditTask from "./pages/Tasks/EditTask"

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
        path: '/tasks',
        element: <App />,
        children: [
            {
                path: '',
                element: <ListTasks />
            },
            {
                path: 'create-task',
                element: <CreateTask />
            },
            {
                path: 'edit-task/:id',
                element: <EditTask />
            },
        ]
    },
    {
        path: '*',
        element: <NotFound />
    }
])

export default routes