import { useCallback, useEffect, useState } from "react"
import Input from "../Input/Input"
import type { FormProps, FormValues, InputChangeEvent } from "../../interfaces"

/**
 * Reusable dynamic form component that manages controlled field state
 * from a declarative list of input configurations and delegates submission to a parent handler.
 *
 * @param props - Component configuration including input definitions, submit button label,
 * submission callback, and optional nested form elements.
 * @returns A rendered controlled `<form>` element.
 */
const Form = ({ inputs, submitTitle, dataHandle, children }: FormProps) => {
    /**
     * Builds a dictionary of initial field values from the provided `inputs` array,
     * defaulting undefined or null input values to an empty string.
     *
     * @returns A {@link FormValues} map keyed by each input's `name`.
     */
    const buildInitialValues = useCallback((): FormValues => {
        return inputs.reduce<FormValues>((acc, input) => {
            acc[input.name] = input.value ?? ""
            return acc
        }, {})
    }, [inputs])

    const [formValues, setFormValues] = useState<FormValues>(buildInitialValues)

    // Synchronize local form state whenever the incoming `inputs` configuration changes
    useEffect(() => {
        setFormValues(buildInitialValues())
    }, [buildInitialValues])

    /**
     * Updates a single field's value in `formValues` in response to a change event.
     *
     * @param name - The `name` key of the field being updated.
     * @param event - Change event emitted by an input, textarea, or select control.
     */
    const handleFieldChange = (name: string, event: InputChangeEvent) => {
        const value = event.target.value
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    /**
     * Prevents default browser form submission and forwards the current
     * `formValues` snapshot to the parent `dataHandle` callback.
     *
     * @param event - Native React form submission event.
     */
    const sendData = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        dataHandle(formValues)
    }

    return (
        <form className="space-y-6" onSubmit={sendData}>
            {inputs.map((input) => (
                <Input
                    key={input.id || input.name}
                    id={input.id}
                    label={input.label}
                    name={input.name}
                    type={input.type}
                    required={input.required}
                    placeholder={input.placeholder}
                    value={formValues[input.name] ?? ""}
                    onChange={(event) => handleFieldChange(input.name, event)}
                />
            ))}

            {/* Optional custom controls (such as status selects or extra actions) */}
            {children}

            <div>
                <button
                    type="submit"
                    className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                >
                    {submitTitle}
                </button>
            </div>
        </form>
    )
}

export default Form