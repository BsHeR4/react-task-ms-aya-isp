import type { InputChangeEvent, InputProps } from "../../interfaces"

/**
 * Reusable form control component that renders either a multi-line `<textarea>`
 * or a standard `<input>` paired with an accessible `<label>`.
 *
 * @param props - Input attributes, label text, default requirement state, and change handler.
 * @returns A labeled form field wrapper containing the rendered control.
 */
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
    /**
     * Shared Tailwind CSS classes applied to both `<textarea>` and `<input>` elements
     * for consistent dark-mode styling and focus rings.
     */
    const baseClass =
        "block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"

    /**
     * Forwards field change events to the parent `onChange` callback when provided.
     *
     * @param event - Change event emitted by the underlying input or textarea element.
     */
    const handleChange = (event: InputChangeEvent) => {
        onChange?.(event)
    }

    /**
     * Renders the appropriate form control based on the configured `type`.
     * Defaults to `<input type={type}>` for all types other than `"textarea"`.
     *
     * @returns The rendered `<textarea>` or `<input>` JSX element.
     */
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