import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateCom } from "./apis/update0Comment.api"
import { deletCom } from "./apis/delet-comment.api"


export function useCommentActions(postId: string, commentId: string) {
    const q = useQueryClient()

    function refresh() {
        q.invalidateQueries({ queryKey: ["feed"] })
        q.invalidateQueries({ queryKey: ["comments", postId] })
    }

    const remove = useMutation({
        mutationFn: () => deletCom(postId, commentId),
        onSuccess: refresh,
        onError: (error) => console.log(error),
    })

    const update = useMutation({
        mutationFn: (formData: FormData) =>  updateCom(postId, commentId, formData),
        onSuccess: refresh,
        onError: (error) => console.log(error),
    })

    return { remove, update }
}