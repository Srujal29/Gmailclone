import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast,{Toaster} from 'react-hot-toast'


const SignUp = () => {
  const navigate = useNavigate()
  const[input , setInput] = useState({
    fullname:"",
    email:"",
    password:''
  });
  const changeHandler = (e) =>{
      setInput({...input,[e.target.name]:e.target.value})
  }
  const submithandler = async(e) =>{
    e.preventDefault();
    try{
        const  res = await axios.post("http://localhost:8080/api/v1/user/register",input,{
          headers:{
            'content-type':"application/json"
          },
          withCredentials:true
        })
          if(res.status === 201 && res.data.success){ // Check for 201 status and success property
            navigate('/login');
            toast.success(res.data.msg); // Use res.data.msg for the message
        } else {
            // This block might catch unexpected 2xx responses that don't match your success format
            toast.error(res.data.msg || 'Registration successful, but response format unexpected.');
        }
    }
catch(error){
    console.log(error);
    toast.error(error.response?.data?.msg || "Something went wrong");
}

    
  }
  return (
    <div className='flex items-center justify-center w-screen mt-10'>
      <form onSubmit={submithandler} className='flex flex-col gap-3 bg-white p-4 w-[20%]'>
        <h1 className='font-bold text-2xl uppercase my-2'>Sign Up</h1>
        
        <input
          onChange={changeHandler}
          type="text"
          value={input.fullname}
          name="fullname"
          placeholder="Name"
          autoComplete="fullname"
          className="border border-gray-400 rounded-md px-2 py-1"
        />
        
        <input
         onChange={changeHandler}
           value={input.email}
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          className="border border-gray-400 rounded-md px-2 py-1"
        />
        
        <input
         onChange={changeHandler}
           value={input.password}
          type="password"
          name="password"
          placeholder="Password"
          autoComplete="new-password"
          className="border border-gray-400 rounded-md px-2 py-1"
        />
        
        <button
          type="submit"
          className="bg-gray-800 p-2 text-white my-2 rounded-md"
        >
          Sign Up
        </button>
        
        <p>
          Already have an account? <Link to={'/login'} className="text-blue-600 underline">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default SignUp
