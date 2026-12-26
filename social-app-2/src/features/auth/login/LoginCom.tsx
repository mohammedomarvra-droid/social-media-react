import { zodResolver } from "@hookform/resolvers/zod"
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";

import { useContext, useState } from "react";
import { ImSpinner3 } from "react-icons/im";
import { toast } from "react-toastify";
import { loginScheme, type loginDataType } from "./schama/Login.schema";
import { Signin } from "./apis/Login.api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../Context/AuthContext";


export default function LoginCom() {

  const [isLoading, setLoading] = useState(false)
  const context = useContext(AuthContext)
  if (!context)
    throw new Error()
  const { isLogin, setLogin,setUser } = context
  console.log(isLogin);
  

  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm<loginDataType>({
    resolver: zodResolver(loginScheme),
    defaultValues: {

      email: '',
      password: '',

    }
  })




  async function onSubmit(data: loginDataType) {
    setLoading(true)
    try {
      const paylod = await Signin(data)
      if (paylod.success) {
        toast.success('Successfull login')
        localStorage.setItem('userToken',paylod.data.token)
        localStorage.setItem('userData',JSON.stringify(paylod.data.user))
        setLogin (paylod.data.token);
        setUser(paylod.data.user)
        setTimeout(() => { navigate('./feed') }, 3200)
        console.log(paylod.data.user);
        
      }
    } catch (error: any) {
      toast.error(error.response.data.message);

    } finally {
      setLoading(false)
    }
  }


  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full  mx-auto flex-col gap-2">


      <div>
        <div className=" block">
          <Label htmlFor="email"> email</Label>
        </div>
        <TextInput {...register('email')} id="email" type="email" shadow />
      </div>
      {errors.email && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
        <span className="font-medium">{errors.email?.message}</span>
      </div>}

      <div>
        <div className=" block">
          <Label htmlFor="password"> password</Label>
        </div>
        <TextInput  {...register('password')} id="password" type="text" shadow />
      </div>
      {errors.password && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
        <span className="font-medium">{errors.password?.message}</span>
      </div>}




      <Button type="submit">
        {isLoading ? <ImSpinner3 /> : 'login'}
      </Button>
    </form>
  );


}
