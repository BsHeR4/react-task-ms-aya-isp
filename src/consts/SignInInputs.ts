import type { SignInInputConfig } from "../interfaces"

const inputs: SignInInputConfig[] = [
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
]

export default inputs