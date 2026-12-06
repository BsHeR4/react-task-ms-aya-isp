import { useCallback, useEffect, useState } from "react"
import Input from "../Input/Input"
import type { FormProps, FormValues, InputChangeEvent } from "../../interfaces"

const Form = ({ inputs, submitTitle, dataHandle, children }: FormProps) => {
    const buildInitialValues = useCallback((): FormValues => {
        return inputs.reduce<FormValues>((acc, input) => {
            acc[input.name] = input.value ?? ""
            return acc
        }, {})
    }, [inputs])

    const [formValues, setFormValues] = useState<FormValues>(buildInitialValues)

    useEffect(() => {
        setFormValues(buildInitialValues())
    }, [buildInitialValues])

    const handleFieldChange = (name: string, event: InputChangeEvent) => {
        const value = event.target.value
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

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