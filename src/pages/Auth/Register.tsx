import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Form from "../../components/Form/Form"
import AuthService, { isApiError } from "../../services/AuthService"
import inputs from "../../consts/RegisterInputs"
import type { FormValues, ValidationErrors } from "../../interfaces"

/**
 * Registration page component that renders the sign-up form, submits new user
 * credentials via {@link AuthService.register}, and surfaces field validation
 * or API errors before navigating to `/tasks`.
 *
 * @returns The rendered registration view.
 */
const Register = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState<boolean>(false)
    const [errors, setErrors] = useState<ValidationErrors>({})

    /**
     * Submits registration form values to the authentication service,
     * maps normalized API errors into state or alerts, and redirects on success.
     *
     * @param data - Submitted registration field values keyed by input name.
     * @returns A promise that resolves once the registration request finishes.
     */
    const handleRegister = async (data: FormValues): Promise<void> => {
        setLoading(true)
        setErrors({})

        try {
            await AuthService.register(data)
            navigate("/tasks")
        } catch (err: unknown) {
            if (isApiError(err)) {
                if (err.type === "VALIDATION") {
                    setErrors(err.errors ?? {})
                } else if (err.type === "TOO_MANY_REQUESTS") {
                    alert(err.message)
                } else {
                    alert(err.message)
                }
            } else if (err instanceof Error) {
                alert(err.message)
            } else {
                alert("Something went wrong.")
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
                            Register a new account to get access
                        </h2>
                    </div>

                    <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                        <Form
                            inputs={inputs}
                            submitTitle="Register"
                            dataHandle={handleRegister}
                        />

                        <p className="mt-10 text-center text-sm/6 text-gray-400">
                            Already have an account?{" "}
                            <Link
                                to="/"
                                className="font-semibold text-indigo-400 hover:text-indigo-300"
                            >
                                Sign in
                            </Link>
                        </p>

                        {/* Render first validation message per invalid field returned by the API */}
                        {Object.keys(errors).length > 0 && (
                            <ul className="mt-4 text-center text-red-400">
                                {Object.entries(errors).map(([key, messages]) => (
                                    <li key={key}>{messages[0]}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </>
            )}
        </>
    )
}

export default Register