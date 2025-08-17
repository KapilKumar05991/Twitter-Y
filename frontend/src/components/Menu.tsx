import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useUserStore } from "@/store/useUserStore"
import { Ellipsis, LogOut } from "lucide-react"

export default function Menu() {
    const logout = useUserStore(state=>state.logout)
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="rounded-full" ><Ellipsis className="box-content size-5" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-24" align="start">
                <DropdownMenuItem onClick={logout}>
                    Log out
                    <DropdownMenuShortcut><LogOut/></DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
