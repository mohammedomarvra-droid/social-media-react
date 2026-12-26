import { useState } from "react"
import type { CommentInterface } from "../interfaces/comment-item.api."
import { Decode } from "../../../utils/decode-fun"
import CommentDropDown from "./CommentDropDown"
import EditCommentForm from "./EditCommentForm"
import { useCommentActions } from "./CommentActions"

export default function CommentItem({ comment }: { comment: CommentInterface }) {
    const [isEditing, setIsEditing] = useState(false)
    const { remove, update } = useCommentActions(comment.post, comment._id)
    const isOwner = comment.commentCreator?._id === Decode()

    function save(formData: FormData) {
        update.mutate(formData, { onSuccess: () => setIsEditing(false) })
    }

    return (
        <div className="my-3">
            <div className="flex items-start gap-3">
                <img className="w-12 h-12 rounded-full object-cover shrink-0" src={comment.commentCreator?.photo} alt="avatar" />

                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{comment.commentCreator?.name}</p>

                    {isEditing ? (
                        <EditCommentForm comment={comment} isSaving={update.isPending} onSave={save} onCancel={() => setIsEditing(false)} />
                    ) : (
                        <>
                            <p className="text-xs text-gray-900">{comment.content}</p>
                            {comment.image && <img src={comment.image} alt="comment" className="w-full h-75 object-cover rounded-lg" />}
                        </>
                    )}
                </div>

                {isOwner && !isEditing && (
                    <CommentDropDown onEdit={() => setIsEditing(true)} onDelete={() => remove.mutate()} isDeleting={remove.isPending} />
                )}
            </div>
        </div>
    )
}