import { Bookmark, Dot, Ellipsis, Heart, MessageCircle, Share } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { AspectRatio } from "./ui/aspect-ratio"
import { Link } from "react-router-dom"
import type { Post, User } from "@/lib/types"
import useTimeAgo from "@/hooks/useTimeAgo"
import { useUserStore } from "@/store/useUserStore"
import { useState } from "react"
import axios from "../lib/axios"

type prop = {
  user: User | null
  post: Post
}

const PostCard = ({ user, post }: prop) => {
  const time = useTimeAgo(post.createdAt)
  const activeUserId = useUserStore.getState().user?._id
  const [likedByUser, setLikedByUser] = useState(post.likes.findIndex(like => like.user == activeUserId) != -1)
  const [likesCount,setLikesCount] = useState(post.likes.length)
  async function toggleLike() {
    const res = await axios.post(`posts/${post._id}/like`)
    setLikedByUser(res.data.data.likeActive)
    setLikesCount((count) => (res.data.data.likeActive ? count+1 : count-1))
  }
  return (
    <div className="flex text-sm border-y max-w-full gap-2 py-2 px-4">
      <Avatar className="sm:size-10">
        <AvatarImage src={user?.imageUrl || 'user.png'} alt='user_logo' className="rounded-full object-cover" />
        <AvatarFallback>user</AvatarFallback>
      </Avatar>
      <div className="grow-1 flex flex-col gap-2">
        <div className="flex justify-between">
          <div className="space-x-1">
            <span className="font-bold">{user?.fullName}</span>
            <span className='text-gray-500 text-sm font-medium'>{user?.username}<Dot className="inline" size={16} />{time}</span>
          </div>
          <Ellipsis size={20} className="hover:text-blue-600 box-content p-1.5 hover:bg-primary/5 rounded-full" />
        </div>
        {/* Text/Media */}
        <div className="text-sm">
          <p>
            <Link to={`/posts/${post._id}`}>
              {post.content}
            </Link>
          </p>
        </div>
        {post.media.length > 0 &&
          <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg">
            <img src={post.media?.[0]} alt="post_image" className="h-full w-full rounded-lg object-cover" />
          </AspectRatio>
        }
        {/* Post Interaction */}
        <div className="text-gray-500 px-4 flex justify-between">
          <div className="hover:text-blue-500 flex cursor-pointer items-center gap-0.5">
            <MessageCircle size={20} /> <span className="text-sm">{post.comments.length}</span>
          </div>
          <button onClick={toggleLike}>
            <div className="hover:text-red-500 flex cursor-pointer items-center gap-0.5">
              <Heart className={`${likedByUser && 'text-red-500'}`} fill={`${likedByUser && 'red'}`} size={20} /> <span className="text-sm">{likesCount}</span>
            </div>
          </button>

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

export default PostCard