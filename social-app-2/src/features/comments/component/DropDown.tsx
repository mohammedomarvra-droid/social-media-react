import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { deletPost } from "../../Posts/api/delet-post.api";
import { UpDatePost } from "../../Posts/api/Update-Post.api";

export const DeleteIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
    </svg>
);

export const UpdateIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </svg>
);

export const DotsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="12" r="2" />
    </svg>
);
export default function DropDownCom({ id, body }: { id: string; body?: string }) {

    const [isOpen, setOpen] = useState(false)


const [isEditing, setIsEditing] = useState(false)
const [text, setText] = useState("")




    const q = useQueryClient()
const {mutate,isPending} =  useMutation({mutationFn:deletPost,
    onSuccess:()=>{
        q.invalidateQueries({queryKey:['feed']})
        q.invalidateQueries({queryKey:['postdetails',id]})

    }
})
const { mutate: editPost, isPending: isUpdating } = useMutation({
    mutationFn: (newText: string) => UpDatePost(id, newText),
    onSuccess: () => {
        q.invalidateQueries({ queryKey: ['feed'] })
        q.invalidateQueries({ queryKey: ['postdetails', id] })
        setIsEditing(false)
    },
    onError: (error) => console.log(error),
})


function deletPostFun(){
    mutate(id)
}

function startEdit() {
    setText(body ?? "")
    setIsEditing(true)
    setOpen(false)
}

if(isPending)return <h2>loading</h2>

    return (
        <>
            <div className="bg-gray-100  flex items-end justify-end w-full">
                <div className="relative inline-block text-left">
                    <button onClick={() => setOpen(!isOpen)} id="dropdown-button" className="inline-flex justify-center w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500">

                        <DotsIcon />
                    </button>
                    {isOpen && <div id="dropdown-menu" className="origin-top-right absolute lift-0 mt-2  rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                        <div className="py-2 p-2" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-button">
                            <a  onClick={deletPostFun} className="flex block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer" role="menuitem">
                                < DeleteIcon /> Delete
                            </a>
                            <a   onClick={startEdit} className="flex block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 active:bg-blue-100 cursor-pointer" role="menuitem">
                                <UpdateIcon /> Update
                            </a>

                        </div>
                    </div>}
                    {isEditing && (
    <div className="w-full p-2 text-black">
        <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2"
        />
       <button onClick={() => editPost(text)} disabled={isUpdating} className="cursor-pointer">
    {isUpdating ? "Saving..." : "Save"}
</button>
        <button onClick={() => setIsEditing(false)} className="ms-3 cursor-pointer">
            Cancel
        </button>
    </div>
)}
                </div>
            </div>

        </>
    )
}
