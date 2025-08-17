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
import Share from "./Share"


function ShareDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="mt-3 rounded-full w-full py-6 font-semibold text-lg" size="lg" >Post</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] md:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Post</DialogTitle>
            <DialogDescription>
              What's going on in your mind
            </DialogDescription>
          </DialogHeader>
          <div className="">
            <Share/>
          </div>
          <DialogFooter>
            <DialogClose asChild>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default ShareDialog

