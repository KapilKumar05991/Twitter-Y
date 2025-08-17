
import PostCard from "@/components/PostCard"
import Share from "@/components/Share"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { usePostStore } from "@/store/usePostStore"
import { useUserStore } from "@/store/useUserStore"
import { Loader2 } from "lucide-react"
import { useEffect } from "react"
import { NavLink } from "react-router-dom"


const Home = () => {
    const user = useUserStore(state => state.user)
    const { feedPosts, setFeedPosts, isLoading, error } = usePostStore(state => state)

    useEffect(() => {
        setFeedPosts()
    }, [])
    
    if (error) {
        return (
            <div className="fixed top-[50vh]"><span className="text-gray-600">{error}</span></div>
        )
    }

    if (!feedPosts || isLoading) {
        return (
            <div className="fixed top-[50vh]"><Loader2 className="animate-spin box-border text-blue-500" size={40} /></div>
        )
    }
    return (
        <div className="w-full">
            {/* Header */}
            <div className='sticky backdrop-blur-sm top-0 bg-background/80 z-20 flex justify-evenly font-bold'>
                <NavLink to={'/home'} className={(isActive) => (isActive ? `flex-1/2 text-center py-4 px-4 hover:bg-primary/10 decoration-4 decoration-blue-400 underline underline-offset-14` : `flex-1/2 text-center py-3 px-4 hover:bg-primary/10`)}>For You</NavLink >
                <NavLink to={'/home'} className='flex-1/2  text-center py-4 px-4 hover:bg-primary/10'>Following</NavLink >
            </div>
            {/* Share */}
            <div className="flex gap-4 p-4">
                <Avatar className="sm:size-10">
                    <AvatarImage src={user?.imageUrl || '/user.png'} alt='user_logo' className="rounded-full object-cover" />
                    <AvatarFallback>user</AvatarFallback>
                </Avatar>
                <Share />
            </div>
            <div>
                {feedPosts.map((post) => (
                    <PostCard key={post._id} user={post.user} post={post} />
                ))}
            </div>
        </div>
    )
}

export default Home