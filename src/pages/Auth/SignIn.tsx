import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Form from "../../components/Form/Form"
import AuthService, { isApiError } from "../../services/AuthService"
import inputs from "../../consts/SignInInputs"
import type { FormValues, ValidationErrors } from "../../interfaces"

/**
 * Sign-in page component that renders the login form, authenticates user credentials
 * via {@link AuthService.login}, and displays field validation or general error messages
 * before redirecting to `/tasks`.
 *
 * @returns The rendered sign-in view.
 */
const SignIn = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState<boolean>(false)
    const [errors, setErrors] = useState<ValidationErrors>({})
    const [generalError, setGeneralError] = useState<string | null>(null)

    /**
     * Authenticates submitted login credentials, normalizes field or general errors
     * into component state, and navigates to `/tasks` upon success.
     *
     * @param data - Submitted sign-in credentials keyed by field name.
     * @returns A promise that resolves once the login attempt completes.
     */
    const handleLogin = async (data: FormValues): Promise<void> => {
        setLoading(true)
        setErrors({})
        setGeneralError(null)

        try {
            await AuthService.login(data)
            navigate("/tasks")
        } catch (err: unknown) {
            if (isApiError(err)) {
                if (err.type === "VALIDATION") {
                    setErrors(err.errors ?? {})
                } else {
                    setGeneralError(err.message)
                }
            } else if (err instanceof Error) {
                setGeneralError(err.message)
            } else {
                setGeneralError("Something went wrong.")
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {loading ? (
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <p className="text-center font-bold text-white">Loading ...</p>
                </div>
            ) : (
                <>
                    <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                        <h1 className="mx-auto h-10 w-auto text-center text-4xl font-extrabold text-white">
                            Task-ms
                        </h1>
                        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
                            Sign in to your account
                        </h2>
                    </div>

                    <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                        <Form
                            inputs={inputs}
                            submitTitle="Sign in"
                            dataHandle={handleLogin}
                        />

                        <p className="mt-10 text-center text-sm/6 text-gray-400">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="font-semibold text-indigo-400 hover:text-indigo-300"
                            >
                                Register
                            </Link>
                        </p>

                        {/* Render first validation error per field returned by the API */}
                        {Object.keys(errors).length > 0 && (
                            <ul className="mt-4 text-center text-red-400">
                                {Object.entries(errors).map(([key, messages]) => (
                                    <li key={key}>{messages[0]}</li>
                                ))}
                            </ul>
                        )}

                        {/* Render non-field authentication, rate-limit, or server errors */}
                        {generalError && (
                            <p className="mt-4 text-center text-sm text-red-400">{generalError}</p>
                        )}
                    </div>
                </>
            )}
        </>
    )
}

export default SignIn