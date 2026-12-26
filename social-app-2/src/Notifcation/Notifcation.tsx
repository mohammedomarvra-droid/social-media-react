import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getNotifcation } from "./api/get-notifcation.api"
import { getNotifcationCount } from "./api/get-notify-count.api"
import { markAllRead, markNotifcation } from "./api/mark-notify-red.api"
const messages: Record<string, string> = {
    like_post: "liked your post",
    comment_post: "commented on your post",
    share_post: "shared your post",
    follow_user: "started following you",
}

const icons: Record<string, string> = {
    like_post: "❤️",

}

const timeAgo = (date: string) => {
    const hours = Math.floor((Date.now() - new Date(date).getTime()) / 3600000)
    return hours < 24 ? `${hours}h` : `${Math.floor(hours / 24)}d`
}

export default function Notifcation() {
    const [unread, setUnread] = useState(false)
    const queryClient = useQueryClient()

    const { data, isLoading, isError } = useQuery({ queryKey: ['notify', unread], queryFn: getNotifcation })
    const { data: dataCount } = useQuery({ queryKey: ['notifyCount'], queryFn: getNotifcationCount })

    const refresh = () => {
        queryClient.invalidateQueries({ queryKey: ['notify'] })
        queryClient.invalidateQueries({ queryKey: ['notifyCount'] })
    }

    const readOne = useMutation({ mutationFn: markNotifcation, onSuccess: refresh })
    const readAll = useMutation({ mutationFn: markAllRead, onSuccess: refresh })

    const tabStyle = (active: boolean) =>
        `rounded-full px-4 py-1.5 text-sm font-bold ${active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"}`

    return (
        <div className="min-h-screen w-full bg-slate-100 p-4">
            <div className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b border-slate-200 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h1 className="text-2xl font-extrabold text-slate-900">Notifications</h1>
                            <p className="mt-1 text-sm text-slate-500">Realtime updates for likes, comments, shares, and follows.</p>
                        </div>
                        <button onClick={() => readAll.mutate()} disabled={readAll.isPending} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-50">
                            ✓✓ Mark all as read
                        </button>
                    </div>

                    <div className="mt-4 flex gap-2">
                        <button onClick={() => setUnread(false)} className={tabStyle(!unread)}>All</button>
                        <button onClick={() => setUnread(true)} className={tabStyle(unread)}>
                            Unread <span className="ms-2 rounded-full bg-white px-2 text-xs text-blue-600">{dataCount?.data.unreadCount}</span>
                        </button>
                    </div>
                </div>

                <div className="space-y-2 p-4">
                    {isLoading && <p className="text-center text-slate-500">Loading...</p>}
                    {isError && <p className="text-center text-red-600">Something went wrong</p>}

                    {data?.data.notifications.map((n) => (
                        <div key={n._id} className={`flex gap-3 rounded-xl border p-3 ${n.isRead ? "border-slate-200" : "border-blue-100 bg-blue-50"}`}>
                            <div className="relative h-10 w-10 shrink-0">
                                <img src={n.actor.photo} alt={n.actor.name} className="h-10 w-10 rounded-full object-cover" />
                                <span className="absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs shadow-sm">{icons[n.type]}</span>
                            </div>

                            <div className="flex-1">
                                <p className="text-sm text-slate-700">
                                    <span className="font-bold text-slate-900">{n.actor.name}</span> {messages[n.type] ?? n.type}
                                </p>
                                {!n.isRead && (
                                    <button onClick={() => readOne.mutate(n._id)} disabled={readOne.isPending} className="mt-2 rounded-md bg-white px-3 py-1 text-xs font-bold text-blue-600 disabled:opacity-50">
                                        ✓ Mark as read
                                    </button>
                                )}
                            </div>

                            <div className="flex items-start gap-3 text-xs text-slate-500">
                                <span>{timeAgo(n.createdAt)}</span>
                                {!n.isRead && <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600"></span>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}