import type { TaskCreationInputConfig } from "../interfaces"


const inputs: TaskCreationInputConfig[] = [
    {
        id: "title",
        label: "Title",
        name: "title",
        type: "text",
        required: true,
    },
    {
        id: "description",
        label: "Description",
        name: "description",
        type: "textarea",
        required: true,
    },
]

export default inputs