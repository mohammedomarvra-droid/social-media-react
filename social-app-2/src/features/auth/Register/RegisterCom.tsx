import { zodResolver } from "@hookform/resolvers/zod"
import { Button, Label, TextInput, Select } from "flowbite-react";
import { useForm } from "react-hook-form";
import { registerScheme, type registerDataType } from "./scheam/register.schema";
import { SignUp } from "./apis/register.api";
import { useState } from "react";
import { ImSpinner3 } from "react-icons/im";
import { toast } from "react-toastify";


export default function RegisterCom() {

  const [isLoading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<registerDataType>({
    resolver: zodResolver(registerScheme),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      dateOfBirth: '',
      gender: 'female'
    }
  })




  async function onSubmit(data: registerDataType) {
    setLoading(true)
    try {
      const paylod = await SignUp(data)
      if (paylod.success)
        toast.success('account created')
    } catch (error: any) {
      toast.error(error.response.data.message);

    } finally {
      setLoading(false)
    }
  }


  








  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full max-w-md mx-auto flex-col gap-2">
      <div>
        <div className=" block">
          <Label htmlFor="name">name</Label>
        </div>
        <TextInput  {...register('name')} id="name" type="text" shadow />
        {errors.name && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.name?.message}</span>
        </div>}
      </div>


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

      <div>
        <div className=" block">
          <Label htmlFor="rePassword">rePassword</Label>
        </div>
        <TextInput   {...register('rePassword')} id="rePassword" type="text" shadow />
        {/* theme={{ field: { input: { colors: { gray: '!bg-slate-500 !text-gray-900' } } } }}  */}
      </div>
      {errors.rePassword && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
        <span className="font-medium">{errors.rePassword?.message}</span>
      </div>}
      <div>
        <div className=" block">
          <Label htmlFor="dateOfBirth">Date</Label>
        </div>
        <TextInput  {...register('dateOfBirth')} id="dateOfBirth" type="date" shadow />
      </div>
      {errors.dateOfBirth && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
        <span className="font-medium">{errors.dateOfBirth?.message}</span>
      </div>}

      <div>
        <div className=" block">
          <Label htmlFor="grnder">Gender</Label>
        </div>
        <Select  {...register('gender')} id="gender" required>
          <option value={'female'}>Female</option>
          <option value={'male'}>Male</option>


        </Select>
        {errors.gender && <div className="p-4 m-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
          <span className="font-medium">{errors.gender?.message}</span>
        </div>}
      </div>

      <Button type="submit">
        {isLoading ? <ImSpinner3 /> : 'Register'}
      </Button>
    </form>
  );


  
}
