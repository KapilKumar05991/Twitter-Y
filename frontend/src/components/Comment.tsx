import { Bookmark, Dot, Ellipsis, Heart, MessageCircle, Share } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import useTimeAgo from "@/hooks/useTimeAgo"

type prop = {
  comment: any
}

const Comment = ({comment}:prop) => {
  const time = useTimeAgo(comment.createdAt)
  return (
    <div className="flex text-sm border-y w-full gap-2.5 py-2 px-4">
        <Avatar className="sm:size-10">
          <AvatarImage src={comment.user.imageUrl || '/user.png'} alt='user_logo' className="object-cover rounded-full" />
          <AvatarFallback>user</AvatarFallback>
        </Avatar>
        <div className="grow-1 flex flex-col gap-2">
          <div className="flex justify-between">
            <div className="space-x-1">
              <span className="font-bold">{comment.user.fullName}</span>
              <span className='text-gray-500 text-sm font-medium'>{comment.user.username} <Dot className="inline" size={16} />{time}</span>
            </div>
            <Ellipsis size={20} className="hover:text-blue-600 box-content p-1.5 hover:bg-primary/5 rounded-full" />
          </div>
          {/* Text/Media */}
          <div className="text-sm">
            <p className="">
              {comment.text}
            </p>
          </div>
          {/* Post Interaction */}
          <div className="text-gray-500 flex px-4 justify-between">
            <div className="hover:text-blue-500 flex cursor-pointer items-center gap-0.5">
              <MessageCircle size={20} /> <span className="text-sm">{comment.comments.length}</span>
            </div>
            <div className="hover:text-red-500 flex cursor-pointer items-center gap-0.5">
              <Heart size={20} /> <span className="text-sm">{comment.likes.length}</span>
            </div>
            <div className="hover:text-blue-500 flex cursor-pointer items-center gap-0.5">
              <Bookmark size={20} />
            </div>
            <div className="hover:text-blue-500 flex cursor-pointer items-center gap-0.5">
              <Share size={20} />
            </div>
          </div>
        </div>
      </div>
  )
}

export default Comment