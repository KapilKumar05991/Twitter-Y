import { Activity, Bell, Ellipsis, HomeIcon, Mail, SearchIcon, SunMoon, User, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import ShareDialog from "./ShareDialog";
import { useUserStore } from "@/store/useUserStore";
import Menu from "./Menu";

const menu = [
    {
        icon: <HomeIcon size={25} />,
        text: "Home",
        link: "/"
    },
    {
        icon: <SearchIcon size={25} />,
        text: "Explore",
        link: "/home"
    },
    {
        icon: <Bell size={25} />,
        text: "Notifications",
        link: "/home"
    },
    {
        icon: <Mail size={25} />,
        text: "Messages",
        link: "/home"
    },
    {
        icon: <Users size={25} />,
        text: "Communities",
        link: "/home"
    },
    {
        icon: <Activity size={25} />,
        text: "Activites",
        link: "/home"
    },
    {
        icon: <Zap size={25} />,
        text: "Premium",
        link: "/home"
    },
    {
        icon: <User size={25} />,
        text: "Profile",
        link: "/profile"
    },
    {
        icon: <SunMoon size={25} />,
        text: "Theme",
        link: "/settings"
    },
    {
        icon: <Ellipsis size={25} />,
        text: "More",
        link: "/home"
    }
]

type LeftBarProps = {
    visible: boolean
}

const LeftSidebar = ({ visible }: LeftBarProps) => {
    const user = useUserStore((state)=>(state.user))
    return (
        <div className={`h-screen fixed lg:sticky xl:w-3/4 z-30 top-0 ${visible ? 'left-0 lg:left-full' : 'left-[-300px]'} backdrop-blur-md bg-background/90 transition-all py-1 px-5 flex flex-col`}>
            {/* Logo */}
            <div className="">
                <span className="inline-flex rounded-full justify-center p-1 bg-black hover:bg-[#292828]">
                    <img className="h-10 rounded-full" src="/Y_Logo.png" alt="y_logo" />
                </span>
            </div>
            {/* Menu */}
            <div className="mt-auto flex flex-col">
                {menu.map((item, index) => (
                    <Link to={item.link} key={index.toString()}>
                        <div className="inline-flex hover:bg-primary/10 rounded-full py-3 px-4 items-center gap-6 text-xl">
                            {item.icon}
                            <span>{item.text}</span>
                        </div>
                    </Link>
                ))}
                <ShareDialog />
            </div>
            <div className="my-auto flex justify-between items-center gap-4 py-2 px-2 rounded-full hover:bg-primary/10">
                <div className="flex items-center gap-4">
                    <Avatar className="w-10 h-10">
                        <AvatarImage src={user?.imageUrl || 'user.png'} alt="user_avatar" className="rounded-full object-cover" />
                        <AvatarFallback className="hover:underline">user_avatar</AvatarFallback>
                    </Avatar>
                    <div>
                        <p>{user?.fullName}</p>
                        <p className="text-sm text-gray-500">{user?.username}</p>
                    </div>
                </div>
                <Menu/>
            </div>
        </div>
    )
}

export default LeftSidebar