import { Button } from "@/components/ui/button"
import { Label } from "@radix-ui/react-label";
import { Input } from "../components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useUserStore } from "@/store/useUserStore";
import axios from "../lib/axios"
import { Loader2 } from "lucide-react";


function Signup() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const {setState,isLoading,error} = useUserStore(state=>state)
  const navigation = useNavigate()
  
  const handleSignup = async (data:any) => {

    try {
        setState({user:null,isAuthenticated:false,isLoading:true,error:null})
        const res = await axios.post('/auth/signup',{
          username:data.username,
          email:data.email,
          password:data.password
        })
        const user = res.data.data 
        setState({user:user,isAuthenticated:true,isLoading:false,error:null})
        navigation('/')
      } catch (error:any) {
        setState({user:null,isAuthenticated:false,isLoading:false,error:error.message})
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit(handleSignup)}
        className="w-full max-w-md rounded-lg border mx-4 p-8 shadow-lg space-y-6"
      >
        <div className="flex items-center justify-center gap-2 rounded-lg">
          <h2 className="text-4xl lg:text-5xl font-bold text-center">Signup</h2>
          <span className="inline-flex rounded-full justify-center p-1 bg-black hover:bg-[#292828]">
            <img className="h-14 rounded-full" src="/Y_Logo.png" alt="y_logo" />
          </span>
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="jhon@gmail.com"
            {...register("email")}
            required
          />
        </div>
        <div>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            type="username"
            placeholder="jhondoe"
            {...register("username")}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Your password"
            {...register("password")}
            required
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full font-bold text-lg rounded-full">
          {isLoading && <Loader2 className="text-blue-500 animate-spin" size={20}/>}
          Signup
        </Button>
        <p className="text-center">Already have an account?  <Link className="text-blue-500" to="/login">Login</Link> </p>
      </form>
    </div>
  )
}

export default Signup

