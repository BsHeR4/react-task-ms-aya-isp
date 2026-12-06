import type { InputChangeEvent, InputProps } from "../../interfaces"

const Input = ({
    id,
    label,
    name,
    type,
    required = true,
    placeholder,
    value,
    onChange,
}: InputProps) => {
    const baseClass =
        "block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"

    const handleChange = (event: InputChangeEvent) => {
        onChange?.(event)
    }

    const renderInput = () => {
        switch (type) {
            case "textarea":
                return (
                    <textarea
                        id={id}
                        name={name}
                        rows={10}
                        required={required}
                        placeholder={placeholder ?? ""}
                        className={baseClass}
                        value={value ?? ""}
                        onChange={handleChange}
                    />
                )

            default:
                return (
                    <input
                        id={id}
                        name={name}
                        type={type}
                        required={required}
                        placeholder={placeholder ?? ""}
                        className={baseClass}
                        value={value ?? ""}
                        onChange={handleChange}
                    />
                )
        }
    }

    return (
        <div>
            <label htmlFor={id} className="block text-sm/6 font-medium text-gray-100">
                {label}
            </label>
            <div className="mt-2">{renderInput()}</div>
        </div>
    )
}

export default Input