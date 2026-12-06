export interface InputProps {
    id: string
    label: string
    name: string
    type: string
    required: boolean
    placeholder: string
    value: string
    onChange: () => void
}