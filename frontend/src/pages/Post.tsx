import { Bookmark, Dot, Ellipsis, Heart, Loader2, MessageCircle, Share } from "lucide-react"
import { AspectRatio } from "../components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar"
import Comment from "../components/Comment"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { useEffect, useState } from "react"
import { usePostStore } from "@/store/usePostStore"
import {  useParams } from "react-router-dom"
import axios from "../lib/axios"
import { useUserStore } from "@/store/useUserStore"
const PostPreview = () => {
  const {setPost, post, isLoading, error} = usePostStore(state => state)
  const activeUserId = useUserStore.getState().user?._id
  const { id } = useParams()
  const [input,setInput] = useState("")
  const [loading,setLoading] = useState(false)
  const [comments,setComments] = useState<Array<any>>([])
  const [likedByUser,setLikedByUser] = useState(false)
  const [likesCount,setLikesCount] = useState(0)

  useEffect(() => {
    setPost(id || '')
    .then(()=>{
      let {comments,likes}  = usePostStore.getState().post
      setLikesCount(likes.length)
      setLikedByUser(usePostStore.getState().post.likes.findIndex(like => like.user == activeUserId)!=-1)
      setComments(comments)
    })
  }, [])
  

  async function toggleLike() {
    const res = await axios.post(`posts/${post._id}/like`)
    setLikedByUser(res.data.data.likeActive)
    setLikesCount((count) => (res.data.data.likeActive ? count+1 : count-1))
  }

  async function handleComment() {
    if(input.trim() == ""){
      return
    }
    setLoading(true)
    const res = await axios.post(`posts/${id}/comment`,{
      text: input
    })
    const newComment = res.data.data
    setInput("")
    setComments([newComment,...comments])
    setLoading(false)
  }
  
  if(error) {
    return (
      <div className="fixed top-[50vh]"><span className="text-gray-600">{error}</span></div>
    )
  }
  
  if (!post || isLoading) {
    return (
      <div className="fixed top-[50vh]"><Loader2 className="animate-spin box-border text-blue-500" size={40} /></div>
    )
  }
  return (
    <div className="w-full">
      <div className="flex text-sm border-y max-w-full gap-2.5 py-2 px-4">
        <Avatar className="sm:size-10">
          <AvatarImage src={post.user?.imageUrl || '/user.png'} alt='user_logo' className="rounded-full object-cover" />
          <AvatarFallback>user</AvatarFallback>
        </Avatar>
        <div className="grow-1 flex flex-col gap-2">
          <div className="flex justify-between">
            <div className="space-x-1">
              <span className="font-bold">{post.user?.fullName}</span>
              <span className='text-gray-500 block text-sm font-medium'>{post.user?.username}</span>
            </div>
            <Ellipsis size={20} className="hover:text-blue-600 box-content p-1.5 hover:bg-primary/5 rounded-full" />
          </div>
          {/* Text/Media */}
          <div className="text-sm">
            <p className="">
              {post.content}
            </p>
          </div>
          {
            post.media.length > 0 &&
            <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg">
              <img src={post.media[0]} alt="post_image" className="h-full w-full rounded-lg object-cover" />
            </AspectRatio>
          }
          <div className="text-gray-500">{new Date(post.createdAt).toUTCString()}</div>
          {/* Post Interaction */}
          <div className="text-gray-500 border-t-2 pt-2 flex px-4 justify-between">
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

      <div className="mb-12">
        {comments && comments.map((comment) => (
          <Comment key={comment._id} comment={comment}/>
        ))}
      </div>
      {/* 1024*5/12 1280*5/12 1536*5/12 */}
      <div className="fixed w-full 3xl:mx-1 md:w-[760px] lg:w-[420px] xl:w-[530px] 2xl:w-[630px] backdrop-blur-sm bottom-0 bg-background/80 z-20 flex gap-4 justify-evenly px-4 py-2 ">
        <Input onChange={(e)=>{setInput(e.target.value)}} id="reply" name="reply" value={input} placeholder="Reply" />
        <Button disabled={loading} onClick={handleComment} className="rounded-full cursor-pointer font-semibold">{loading && <Loader2 className="animate-spin text-blue-500" size={20}/>}Comment</Button>
      </div>
    </div>
  )
}

export default PostPreview