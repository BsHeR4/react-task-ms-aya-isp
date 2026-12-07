import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { RouterProvider } from "react-router-dom"
import routes from "./routes.tsx"

/**
 * Application entry point that mounts the root React tree into the `#root` DOM element,
 * wraps rendering in `StrictMode`, and connects client-side routing via {@link RouterProvider}.
 */
const rootElement = document.getElementById("root")

// Mount the router-backed application once the root container is resolved
if (rootElement) {
    createRoot(rootElement).render(
        <StrictMode>
            <RouterProvider router={routes} />
        </StrictMode>
    )
}