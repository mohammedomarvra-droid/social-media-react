import { useEffect, useMemo } from "react"
import { useForm, useWatch } from "react-hook-form"
import type { CommentInterface } from "../interfaces/comment-item.api."

interface FormValues {
    content: string
    image?: FileList
}

interface Props {
    comment: CommentInterface
    isSaving: boolean
    onSave: (formData: FormData) => void
    onCancel: () => void
}

export default function EditCommentForm({ comment, isSaving, onSave, onCancel }: Props) {
    const { register, handleSubmit, control } = useForm<FormValues>({
        defaultValues: { content: comment.content ?? "" },
    })

    const file = useWatch({ control, name: "image" })?.[0]
    const preview = useMemo(() => (file ? URL.createObjectURL(file) : comment.image), [file, comment.image])

    useEffect(() => {
        return () => {
            if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview)
        }
    }, [preview])

    function submit({ content }: FormValues) {
        if (!content.trim() && !file) return

        const formData = new FormData()
        if (content.trim()) formData.append("content", content.trim())
        if (file) formData.append("image", file)
        onSave(formData)
    }

    return (
        <form onSubmit={handleSubmit(submit)} className="text-gray-900">
            <textarea {...register("content")} autoFocus className="w-full resize-none bg-transparent text-xs outline-none border-b border-blue-400" />

            {preview && <img src={preview} alt="comment" className="w-full h-75 object-cover rounded-lg" />}

            <div className="flex gap-3 mt-2 text-sm">
                <label className="cursor-pointer text-blue-600">
                    Change image
                    <input type="file" accept="image/*" className="hidden" {...register("image")} />
                </label>
                <button type="submit" disabled={isSaving} className="cursor-pointer">
                    {isSaving ? "Saving..." : "Save"}
                </button>
                <button type="button" onClick={onCancel} className="cursor-pointer">Cancel</button>
            </div>
        </form>
    )
}