import type { InputProps } from "../interfaces"

export type SignInFieldName = "email" | "password"

export interface SignInInputConfig extends Omit<InputProps, "name"> {
    name: SignInFieldName
}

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