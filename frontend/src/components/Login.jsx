import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast,{Toaster} from 'react-hot-toast'
import { setAuthUser } from '../redux/appSlice'
const Login = () => {

  const dispatch = useDispatch()
     const navigate = useNavigate()
  const[input , setInput] = useState({
  
    email:"",
    password:''
  });
  const changeHandler = (e) =>{
      setInput({...input,[e.target.name]:e.target.value})
  }
  const submithandler = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:8080/api/v1/user/login",
      input,
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    if (res.status === 200) {
      dispatch(setAuthUser(res.data.user))
      navigate("/");
      toast.success(res.data.msg);
    } else {
      toast.error(res.data.msg || "Unexpected response");
    }
  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.msg || "Something went wrong");
  }
};




  return (
     <div className='flex items-center justify-center w-screen mt-10'>
        <form onSubmit={submithandler} className='flex flex-col gap-3 bg-white p-4 w-[20%]'>
            <h1 className='font-bold text-2xl uppercase my-2'>Login</h1>
            <input onChange={changeHandler} value={input.email} name='email'type="email" placeholder='Email' className='border border-gray-400 rounded-md px-2 py-1'/>
            <input onChange={changeHandler} value={input.password} name='password' type="password" placeholder='Password' className='border border-gray-400 rounded-md px-2 py-1'/>
            <button type='submit' className='bg-gray-800 p-2 text-white my-2 rounded-md'>Login</button>
             <p>
          Don't  have an account? <Link to={'/signup'} className="text-blue-600 underline">SignUp</Link>
        </p>
        </form>
    </div>
  )
}

export default Login