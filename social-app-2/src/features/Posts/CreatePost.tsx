import React, { useState } from 'react'
import { addPost } from './create-post.api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

export default function CreatePost() {

    const [body, setBody] = useState<string>('')
    const [image, setImage] = useState<File | null>(null)
    const [imgPreview, setImgPreview] = useState('')

    const Qure = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: addPost,
        onSuccess: () => {
            Qure.invalidateQueries({ queryKey: ['feed'] })
            toast.success('post created succesFully ')
            close()
        },
        onError: (ere: any) => {
            toast.error(ere.response.data.message || 'some thing wrong')
        }

    })


    function getBody(e: React.ChangeEvent<HTMLInputElement>) {

        setBody(e.target.value)

    }

    function getImage(e: React.ChangeEvent<HTMLInputElement>) {

        const imgFile = e.target.files?.[0]
        if (!imgFile) return
        setImage(imgFile)
        setImgPreview(URL.createObjectURL(imgFile))
        e.target.value = ''

    }

    function closeImag() {
        setImgPreview('')
    }

    function close() {
        closeImag()
        setBody('')
    }

    async function addPostFun() {
        const formdata = new FormData
        formdata.append('body', body)
        if (image)
            formdata.append('image', image)

        mutate(formdata)

    }

    return (
        <>




            <div className="editor mx-auto rounded-lg flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
                <input onChange={getBody} className="title bg-gray-100 border border-gray-300 p-2 mb-4 outline-none" spellCheck="false" placeholder="What's on your mind?" type="text" value={body} />




                {imgPreview && <div className='relative'>
                    <img className='w-full max-h-70 object-cover' src={imgPreview} />
                    <div onClick={closeImag} className='absolute top-5 left-5'>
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
                    <input onChange={getImage} type="file" className='hidden' id='file' />

                    <label htmlFor="file">
                        <svg className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>

                    </label>

                </div>

                <div className="buttons flex">
                    <div className="btn border border-gray-300 p-1 px-4 font-semibold cursor-pointer text-gray-500 ml-auto" onClick={close}>Cancel</div>
                    <div className="btn border border-indigo-500 p-1 px-4 font-semibold cursor-pointer text-gray-200 ml-2 bg-indigo-500" onClick={addPostFun}>
                        post {isPending ? 'posting....' : ''}
                    </div>
                </div>
            </div>
        </>
    )
}
