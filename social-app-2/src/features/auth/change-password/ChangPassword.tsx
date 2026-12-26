import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { useContext, useState } from "react"
import { useForm } from "react-hook-form"
import { FaEye, FaEyeSlash } from "react-icons/fa"
import { ImSpinner3 } from "react-icons/im"
import { toast } from "react-toastify"
import * as z from "zod"

import { AuthContext } from "../../../Context/AuthContext"
import { changePassword } from "./api/change-password.api"

const passwordRule = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/

const schema = z
    .object({
        password: z.string().min(1, "Enter your current password"),
        newPassword: z
            .string()
            .regex(passwordRule, "Use 8+ characters with upper, lower, number and symbol"),
    })
    .refine((values) => values.password !== values.newPassword, {
        message: "New password must be different",
        path: ["newPassword"],
    })

type ChangePasswordValues = z.infer<typeof schema>

const inputClass =
    "block w-full rounded-lg border-2 border-gray-300 bg-white px-3 py-2 pr-11 shadow-md focus:border-gray-600 focus:outline-none"

export default function ChangePasswordFun() {
    const context = useContext(AuthContext)
    if (!context) throw new Error("AuthContext is missing")
    const { setLogin } = context

    const [showCurrent, setShowCurrent] = useState(false)
    const [showNew, setShowNew] = useState(false)

    const { register, handleSubmit, reset, formState: { errors } } = useForm<ChangePasswordValues>({
        resolver: zodResolver(schema),
        defaultValues: { password: "", newPassword: "" },
    })

    const { mutate, isPending } = useMutation({
        mutationFn: (values: ChangePasswordValues) => changePassword(values),
        onSuccess: (response) => {
            const newToken = response?.data?.token ?? response?.token
            if (newToken) {
                localStorage.setItem("userToken", newToken)
                setLogin(newToken)
            }
            toast.success("Password changed")
            reset()
        },
        onError: (error: AxiosError<{ message?: string }>) => {
            toast.error(error.response?.data?.message ?? "Could not change password")
        },
    })

    return (
        <div className="mx-auto w-full max-w-sm px-6 py-24">
            <h1 className="text-center font-semibold text-black">Change your password</h1>

            <form onSubmit={handleSubmit((values) => mutate(values))} className="mt-8">
                <div className="py-2">
                    <label htmlFor="password" className="px-1 text-sm text-gray-600">Current password</label>
                    <div className="relative">
                        <input {...register("password")} id="password" type={showCurrent ? "text" : "password"}
                            autoComplete="current-password" className={inputClass} />
                        <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                            aria-label={showCurrent ? "Hide current password" : "Show current password"}
                            className="absolute inset-y-0 right-0 px-3 text-gray-700">
                            {showCurrent ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.password && (
                        <p role="alert" className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                    )}
                </div>

                <div className="py-2">
                    <label htmlFor="newPassword" className="px-1 text-sm text-gray-600">New password</label>
                    <div className="relative">
                        <input {...register("newPassword")} id="newPassword" type={showNew ? "text" : "password"}
                            autoComplete="new-password" className={inputClass} />
                        <button type="button" onClick={() => setShowNew(!showNew)}
                            aria-label={showNew ? "Hide new password" : "Show new password"}
                            className="absolute inset-y-0 right-0 px-3 text-gray-700">
                            {showNew ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>
                    {errors.newPassword && (
                        <p role="alert" className="mt-1 text-sm text-red-600">{errors.newPassword.message}</p>
                    )}
                </div>

                <button type="submit" disabled={isPending}
                    className="mt-6 flex w-full justify-center rounded-lg bg-gray-800 px-6 py-3 text-lg font-semibold text-white shadow-xl hover:bg-black disabled:opacity-60">
                    {isPending ? <ImSpinner3 className="animate-spin" /> : "Change password"}
                </button>
            </form>
        </div>
    )
}