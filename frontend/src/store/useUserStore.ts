import { create } from "zustand"
import { devtools } from 'zustand/middleware'
import axios from "../lib/axios"
import type { User } from "@/lib/types"



type state = {
    user: User | null
    isAuthenticated: boolean
    isLoading:boolean
    error: string | null
    setState: (state:any) => void
    authenticate: () => Promise<{}>
    logout: () => void
}


export const useUserStore = create<state>()(
    devtools((set) => ({
        user: null,
        isAuthenticated: false,
        error:null,
        loading:false,
        setState: (state) => set(state),
        authenticate: async () => {
            try {
                set({user:null,isAuthenticated:false,isLoading:true,error:null})
                const res = await axios.get('/auth/me')
                const user = res.data.data
                set({user:user,isAuthenticated:true,error:null,isLoading:false})
            } catch (error:any) {
                const errmsg = error.message
                set({user:null,error:errmsg,isAuthenticated:false,isLoading:false})
            }
        },
        logout: async() => {
            await axios.get('/auth/logout')
            set({ user:null,isAuthenticated:false,isLoading:false,error:null })
        }
    }))
)
