import type { InputProps } from "../interfaces"

const inputs: InputProps[] = [
    {
        id: "name",
        label: "Full name",
        name: "name",
        type: "text",
        required: true,
    },
    {
        id: "email",
        label: "Email address",
        name: "email",
        type: "email",
        required: true,
    },
    {
        id: "password",
        label: "Password",
        name: "password",
        type: "password",
        required: true,
    },
    {
        id: "password_confirmation",
        label: "Confirm password",
        name: "password_confirmation",
        type: "password",
        required: true,
    },
]

export default inputs