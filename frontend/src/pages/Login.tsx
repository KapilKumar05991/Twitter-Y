import { Button } from "@/components/ui/button"
import { Label } from "@radix-ui/react-label";
import { Input } from "../components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import axios from "../lib/axios";
import { useUserStore } from "@/store/useUserStore";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";

function Login() {

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const navigation = useNavigate()
  
  const {setState,isLoading,error} = useUserStore(state=>state)

  const handleLogin = async (data:any) => {
    try {
        setState({user:null,isAuthenticated:false,isLoading:true,error:null})
        const res = await axios.post('/auth/signin',{
          username:data.emailOrUsername,
          email:data.emailOrUsername,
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
    <div className="flex h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit(handleLogin)}
        encType="multipart/form-data"
        className="w-full max-w-md rounded-lg border mx-4 p-8 shadow-lg space-y-6"
      >
        <div className="flex items-center justify-center gap-2 rounded-lg">
          <h2 className="text-4xl lg:text-5xl font-bold text-center">Login</h2>
          <span className="inline-flex rounded-full justify-center p-1 bg-black hover:bg-[#292828]">
            <img className="h-14 rounded-full" src="/Y_Logo.png" alt="y_logo" />
          </span>
        </div>

        <div>
          <Label htmlFor="email">Email or Username</Label>
          <Input
            id="email"
            type="text"
            placeholder="jhon123 or jhon@gmail.com"
            {...register("emailOrUsername")}
            required
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="password"
            {...register('password')}
            required
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full font-bold text-lg rounded-full">
          {isLoading && <Loader2 className="text-blue-500 inline animate-spin" size={20}/>}Login
        </Button>
        <p className="text-center">Don't have an account?  <Link className="text-blue-500" to="/signup">Signup</Link> </p>
      </form>
    </div>
  )
}

export default Login

