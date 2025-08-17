import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { useForm } from 'react-hook-form'
import axios from "../lib/axios"
import { useUserStore } from "@/store/useUserStore"
import { useState } from "react"
import { Loader2 } from "lucide-react"


function EditProfile() {
  const {user,setState} = useUserStore(state=>state)

  const [isLoading,setIsLoading] = useState(false)
  const [open,setOpen] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const onSubmit = async (data: any) => {
    const formData = new FormData();
    formData.append('fullName',data.fullName)
    formData.append('location',data.location)
    formData.append('bio',data.bio)
    if(data.image && data.image[0]){
      formData.append('image',data.image[0]);
    }
    try {
      setIsLoading(true)
      const res = await axios.put('/users/profile/edit',formData)
      const user = res.data.data
      setState({user:user,isAuthenticated:true,isLoading:false,error:null})
      setOpen(false)
      
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  
  }

  const imgUrl =  watch("image") && watch("image").length > 0  ? URL.createObjectURL(watch("image")[0]) : null

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-full font-bold">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[500px]">
        <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-1 grid gap-4">
            <div className="flex gap-2 items-center justify-evenly">
              <Avatar className="size-32 lg:size-40">
                <AvatarImage src={imgUrl || user?.imageUrl || 'user.png' } alt='user_logo' className="bg-white object-cover rounded-full" />
                <AvatarFallback>Avatar</AvatarFallback>
              </Avatar>
              <input className="hidden" type="file"  id="pic" {...register("image")} />
              <Label htmlFor="pic" className="border rounded-full h-fit px-4 py-2 font-bold" >Change Picture</Label>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue={user?.fullName} placeholder="eg. Jhon Doe" {...register('fullName')} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="bio">Bio</Label>
              <Input id="bio" defaultValue={user?.bio} placeholder="eg. actor and youtuber" {...register('bio')} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="loc">Location</Label>
              <Input id="loc" defaultValue={user?.location} placeholder="eg. India" {...register('location')} />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline" disabled={isLoading} className="cursor-pointer rounded-full font-semibold">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isLoading} className="cursor-pointer rounded-full font-semibold">{isLoading && <Loader2 className="inline text-blue-600 animate-spin" size={30}/>} Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditProfile
