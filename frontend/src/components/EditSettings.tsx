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
import { AspectRatio } from "./ui/aspect-ratio"
import { Ratio, RectangleHorizontal, Square } from "lucide-react"
import { useState, type Dispatch, type SetStateAction } from "react"

type EditorProps = {
    imgUrl: string | undefined
    setMediaRatio : Dispatch<SetStateAction<number>>
}

export function EditSettings({ imgUrl,setMediaRatio }: EditorProps) {
    const [ratio,setRatio] = useState<number>(16/9)
    function handleRatio(ratio:number){
        setRatio(ratio)
    }
    return (
        <Dialog>
           
                <DialogTrigger asChild>
                    <Button size={"sm"} className='cursor-pointer bg-black/40 z-20 absolute top-1 left-1 rounded-full border-1 text-sm font-bold'>Edit</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] md:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Crop Media</DialogTitle>
                        <DialogDescription>
                            Make changes to your image here. Click save when you&apos;re
                            done.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <AspectRatio ratio={ratio} className="bg-muted rounded-lg">
                            <img src={imgUrl} alt="post_image" className="h-full w-full rounded-lg object-cover" />
                        </AspectRatio>
                        <div className="flex justify-evenly">
                        <Button onClick={()=>{handleRatio(1/1)}} variant={"outline"} className={`cursor-pointer ${ratio == 1?'text-blue-500':null} hover:text-blue-500`} size={"icon"}><Ratio/></Button>
                        <Button onClick={()=>{handleRatio(16/9)}} variant={"outline"} className={`cursor-pointer ${ratio == 16/9?'text-blue-500':null} hover:text-blue-500`} size={"icon"}><RectangleHorizontal/></Button>
                        <Button onClick={()=>{handleRatio(4/3)}} variant={"outline"} className={`cursor-pointer ${ratio == 4/3?'text-blue-500':null} hover:text-blue-500`} size={"icon"}><Square/></Button>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button className="rounded-full font-bold" variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                            <Button onClick={()=>{setMediaRatio(ratio)}} className="ml-auto rounded-full font-bold" type="submit">Save</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            
        </Dialog>
    )
}
