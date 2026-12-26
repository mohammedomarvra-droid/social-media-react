import { useState } from "react"
import { DeleteIcon, DotsIcon, UpdateIcon } from "./DropDown"

interface Props {
    onEdit: () => void
    onDelete: () => void
    isDeleting: boolean
}

export default function CommentDropDown({ onEdit, onDelete, isDeleting }: Props) {
    const [isOpen, setOpen] = useState(false)
    const itemClass = "flex gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"

    function choose(action: () => void) {
        setOpen(false)
        action()
    }

    return (
        <div className="relative">
            <button type="button" onClick={() => setOpen(!isOpen)} className="p-1 text-gray-700 cursor-pointer">
                <DotsIcon />
            </button>
            {isOpen && (
                <div className="absolute right-0 z-10 rounded-md bg-white shadow-lg">
                    <button type="button" onClick={() => choose(onDelete)} disabled={isDeleting} className={itemClass}>
                        <DeleteIcon /> Delete
                    </button>
                    <button type="button" onClick={() => choose(onEdit)} className={itemClass}>
                        <UpdateIcon /> Update
                    </button>
                </div>
            )}
        </div>
    )
}