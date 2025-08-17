import LeftSidebar from "@/components/LeftSidebar"
import RightSidebar from "@/components/RightSidebar";
import { useUserStore } from "@/store/useUserStore";


import { Loader, Loader2, Sidebar, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

function Layout() {
    const navigation = useNavigate()
    const [open, setOpen] = useState<boolean>(false)
    const { authenticate, isAuthenticated, error, isLoading } = useUserStore(state => state)
    useEffect(() => {
        let swidth = window.screen.width
        if (swidth >= 1024) {
            setOpen(true)
        }
        if (!isAuthenticated) {
            authenticate()
                .then(() => {
                    const status = useUserStore.getState().isAuthenticated
                    if (!status) {
                        navigation("/login")
                    }
                })
        }

    }, [isAuthenticated])

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="text-blue-500 animate-spin" size={40} />
            </div>
        )
    }
    return (
        <div className="mx-auto container flex min-h-screen">
            <div className='w-0 lg:w-1/4 block'>
                <LeftSidebar visible={open} />
            </div>
            <div className="flex w-full lg:w-5/12 border-x mx-auto justify-center">
                <div className={`lg:hidden transition-all z-30 fixed top-5 ${open ? 'left-[220px]' : 'left-4'}`}>
                    <button onClick={() => { setOpen(!open) }}>
                        {open ? <X /> : <Sidebar />}
                    </button>
                </div>
                <Outlet />
            </div>
            <div className="lg:w-1/3 hidden lg:block ">
                <RightSidebar />
            </div>
        </div>
    );
}

export default Layout