import { useMutation, useQueryClient } from '@tanstack/react-query'
import React, { useRef, useState,  } from 'react'
import { addComment } from './apis/add.comment.api'

export default function CreateComment({ id }: { id: string }) {

    const content = useRef<HTMLTextAreaElement>(null)
    const [image, setImage] = useState<File | null>(null)
    const [imgPreview, setImgPreview] = useState('')

    const Query = useQueryClient()

    const { mutate, data, isPending } = useMutation({ mutationFn: addComment ,
        onSuccess:()=>{
            Query.invalidateQueries({queryKey:['feed']})
            Query.invalidateQueries({queryKey: ['comments',id]})
            close()

        }
    })
    console.log(data);




    function getImage(e: React.ChangeEvent<HTMLInputElement>) {

        const imgFile = e.target.files?.[0]
        if (!imgFile) return
        setImage(imgFile)
        setImgPreview(URL.createObjectURL(imgFile))
    


    }



    function getData(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        console.log(content.current?.value);
        console.log(image);
        const formData = new FormData()
        formData.append('content', content.current?.value!)
        if (image)
            formData.append('image', image)

        mutate({ id, formData })




    }

    function closeImag() {
        setImage(null)
        setImgPreview('')
    }

    function close() {
        closeImag()
        if (content.current)
            content.current!.value = ""
    }

    return (

        <div className="flex mx-auto items-center justify-center shadow-lg  mb-4 ">
            <form onSubmit={getData} className="w-full max-w-xl bg-white rounded-lg px-4 pt-2 py-2">
                <div className="flex flex-wrap -mx-3 mb-6">
                    <h2 className="px-4 pt-3 pb-2 text-gray-800 text-xs font-bold">Add a new comment</h2>
                    <div className="w-full md:w-full px-4 mb-2 mt-2">
                        <textarea ref={content} className="bg-gray-100 text-black  rounded border border-gray-400 leading-normal resize-none w-full h-15 py-1 px-3 font-medium placeHolder-gray-700 focus:outline-none focus:bg-white" name="body" placeholder='Type Your Comment' required></textarea>
                    </div>


                    {imgPreview && <div className='relative '>
                        <img className='w-full max-h-70 object-cover' src={imgPreview} />
                        <div onClick={closeImag} className='absolute top-5 left-5 text-black'>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </div>
                    </div>}
                    <div className="icons flex text-gray-500 m-2">
                        <input onChange={getImage} type="file" className='hidden' id={`file-${id}`} />

                        <label htmlFor={`file-${id}`}>
                            <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>

                        </label>

                    </div>
                    <div className="w-full md:w-full flex items-start md:w-full px-3">
                        <div className="flex items-start w-1/2 text-gray-700 px-2 mr-auto">

                            <p className="text-xs md:text-sm pt-px"></p>
                        </div>
                        <div className="-mr-1">
                            <input type='submit' className="bg-white text-gray-700 font-medium py-1 px-4 border border-gray-400 rounded-lg tracking-wide mr-1 hover:bg-gray-100" value={isPending ? "postComment.." : "postComment"} />
                        </div>
                    </div>
                </div>
            </form>
        </div>

    )
}


//https://www.creative-tim.com/twcomponents/component/comment-form
//https://documenter.getpostman.com/view/5709532/2sBXcBnNAq#a79b249d-6817-41c8-bc64-7e1fd861f650
