import EditProfile from '@/components/EditProfile';
import PostCard from '@/components/PostCard';
import { usePostStore } from '@/store/usePostStore';
import { useUserStore } from '@/store/useUserStore';
import { ArrowLeft, CalendarDays, Loader2 } from 'lucide-react';
import { Search } from "lucide-react"
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
function Profile() {
    const user = useUserStore(state => state.user)
    const { userPosts, setUserPosts, error, isLoading } = usePostStore(state => state)

    //@ts-ignore
    const doj = new Date(user?.createdAt)
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sep", "Oct", "Nov", "Dec"]

    useEffect(() => {
        setUserPosts()
    }, [])

    if (error) {
        return (
            <div className="fixed top-[50vh]"><span className="text-gray-600">{error}</span></div>
        )
    }

    if (!userPosts || isLoading) {
        return (
            <div className="fixed top-[50vh]"><Loader2 className="animate-spin box-border text-blue-500" size={40} /></div>
        )
    }
    return (
        <div className='w-full'>
            {/* Header */}
            <div className='sticky backdrop-blur-sm top-0 bg-background/80 z-20 flex items-center justify-between py-1 px-4'>
                <div className='flex gap-4 justify-center items-center'>
                    <div className='p-2 hover:bg-primary/10 rounded-full '>
                        <ArrowLeft size={20} />
                    </div>
                    <div className='flex-col'>
                        <p className='mt-0 font-bold text-xl '>{user?.fullName}</p>
                        <div className='text-xs text-gray-500 '> 0 posts</div>
                    </div>
                </div>
                <div className='p-2 hover:bg-primary/10 rounded-full'>
                    <Search size={20} />
                </div>
            </div>

            {/* Profile */}
            <div className='border h-50 bg-primary/15 relative'>
                <img className='hover:opacity-90 z-10 object-cover size-37 absolute left-6 top-35 rounded-full border-5 border-background' src={user?.imageUrl || 'user.png'} alt="" />
            </div>
            <div className='flex py-3 px-4 items-center justify-end'>
                <EditProfile />
            </div>

            {/* User Details */}
            <div className='mt-10 px-4 space-y-2' >
                <div>
                    <p className='font-bold text-xl'>{user?.fullName}</p>
                    <p className='text-gray-500 text-sm font-medium'>{user?.username}</p>
                </div>
                <div className='text-sm flex gap-1 text-gray-500'>
                    <CalendarDays size={18} />
                    <p>Joined {doj.getDate() + " " + months[doj.getMonth()] + " " + doj.getFullYear()} </p>
                </div>
                {user?.bio && <div className='text-sm flex gap-1 text-gray-500'>
                    <p>{user?.bio}</p>
                </div>}
                {user?.location && <div className='text-sm flex gap-1 text-gray-500'>
                    <p>{user?.location}</p>
                </div>}

                <div className='flex gap-4 text-sm font-semibold'>
                    <p className='hover:cursor-pointer hover:underline'>{user?.following.length} <span className='font-medium text-gray-500'>Following</span></p>
                    <p className='hover:cursor-pointer hover:underline'>{user?.followers.length} <span className='font-medium text-gray-500'>Followers</span></p>
                </div>
            </div>

            {/* Links */}
            <div className='flex justify-between mt-6 font-bold'>
                <NavLink to={'/profile'} className={(isActive) => (isActive ? `py-3 px-4 hover:bg-primary/10 decoration-4 decoration-blue-400 underline underline-offset-13` : `py-3 px-4 hover:bg-primary/10`)}>Posts</NavLink >
                <NavLink to={'/profile'} className='py-3 px-4 hover:bg-primary/10'>Replies</NavLink >
                <NavLink to={'/profile'} className='py-3 px-4 hover:bg-primary/10'>Highlights</NavLink >
                <NavLink to={'/profile'} className='py-3 px-4 hover:bg-primary/10'>Articles</NavLink >
                <NavLink to={'/profile'} className='py-3 px-4 hover:bg-primary/10'>Media</NavLink >
                <NavLink to={'/profile'} className='py-3 px-4 hover:bg-primary/10'>Likes</NavLink >
            </div>
            <div>
                {userPosts.map(post => (
                    <PostCard key={post._id} user={user} post={post} />
                ))}
            </div>
        </div>
    )
}

export default Profile;