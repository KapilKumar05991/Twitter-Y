import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Image, Loader2, Smile, X } from "lucide-react"
import { useState, type ChangeEvent } from "react"
import { AspectRatio } from "./ui/aspect-ratio"
import { EditSettings } from "./EditSettings"
import { useForm } from "react-hook-form"
import axios from "../lib/axios"
import { usePostStore } from "@/store/usePostStore"

const Share = () => {
    const {setUserPosts,setFeedPosts} = usePostStore(state => state)
    const { register, handleSubmit, watch, resetField, formState: { errors } } = useForm();
    const [mediaRatio, setMediaRatio] = useState<number>(16 / 9)
    const [isLoading,setIsLoading] = useState(false)


    const onSubmit = async (data: any) => {
        if(data.content == '' && data.images.length == 0){
            return 
        }
        const formData = new FormData()
        formData.append('content', data.content)
        if (data.images && data.images[0]) {
            formData.append('images', data.images[0]);
        }
        try {
            setIsLoading(true)
            await axios.post('/posts/create',formData)
            setUserPosts()
            setFeedPosts()
            resetField('content')
            resetField('images')
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
        }
            
    }

    const imgUrl = watch("images") && watch("images").length > 0 ? URL.createObjectURL(watch("images")[0]) : null
    return (
        <div className="flex-1 font-3xl">
            <form onSubmit={handleSubmit(onSubmit)}>
                <Textarea id="text_input" {...register('content')} className="border-0 shadow-none text-lg md:text-lg focus-visible:ring-0 resize-none" placeholder="What is happening?" />
                {
                    imgUrl && <div className="mt-2 relative">
                        <EditSettings imgUrl={imgUrl} setMediaRatio={setMediaRatio} />
                        <Button size="icon" onClick={() => { resetField("images") }} className='cursor-pointer bg-black/40 z-20 absolute top-1 right-1 rounded-full border-1 text-sm font-bold'><X /></Button>
                        <AspectRatio ratio={mediaRatio} className="bg-muted rounded-lg">
                            <img src={imgUrl} alt="post_image" className="h-full w-full rounded-lg object-cover" />
                        </AspectRatio>
                    </div>
                }

                <div className="mt-2 flex items-center justify-between">
                    <input  {...register('images')} id="imgs" className="hidden" type="file" />
                    <div className="flex text-blue-400">
                        <label htmlFor="imgs">
                            <Image className="box-content p-2 hover:bg-primary/5 rounded-full" size={20} />
                        </label>
                        <Smile className="box-content p-2 hover:bg-primary/5 rounded-full" size={20} />
                    </div>
                    <Button variant='outline' disabled={isLoading} className='rounded-4xl border-1 font-bold'>{isLoading && <Loader2 className="inline text-blue-500 animate-spin" size={20}/>}Post</Button>
                </div>
            </form>
        </div>
    )
}

export default Share