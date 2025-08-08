import React, { useState } from 'react'
import { RxCross2 } from 'react-icons/rx'
import { useDispatch, useSelector } from 'react-redux'
import { setEmails, setOpen } from '../redux/appSlice'
import toast from 'react-hot-toast'
import axios from 'axios'

const SendEmail = () => {
  const dispatch = useDispatch()
  const { open, emails, user } = useSelector(store => store.app)

  const [formdata, setFormdata] = useState({
    to: "",
    subject: "",
    message: ""
  })

  const changeHandler = (e) => {
    setFormdata({ ...formdata, [e.target.name]: e.target.value })
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      if (!user || !user._id) {
        toast.error("User not authenticated. Please login.")
        return
      }

      const payload = {
        ...formdata,
        userId: user._id  // Send userId to backend
      }

      const res = await axios.post("http://localhost:8080/api/v1/email/create", payload, {
        headers: { 'Content-Type': "application/json" },
        withCredentials: true,
      })

      // Add newly created email to the redux store
      dispatch(setEmails([...emails, res.data.email]))

      // Clear the form
      setFormdata({ to: "", subject: "", message: "" })

      // Close the compose window
      dispatch(setOpen(false))

      toast.success("Email sent successfully!")

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <div className={`${open ? 'block' : 'hidden'} bg-white max-w-6xl shadow-xl shadow-slate-600 rounded-t-md`}>
      <div className='flex items-center justify-between px-3 py-2 bg-[#F2F6FC]'>
        <h1>New Message</h1>
        <div onClick={() => dispatch(setOpen(false))} className='p-2 rounded-full hover:bg-gray-200 cursor-pointer'>
          <RxCross2 size={'20px'} />
        </div>
      </div>
      <form onSubmit={submitHandler} className='flex flex-col p-3 gap-2'>
        <input
          onChange={changeHandler}
          value={formdata.to}
          name='to'
          type="email"
          placeholder='To'
          className='outline-none py-1'
          required
        />
        <input
          onChange={changeHandler}
          value={formdata.subject}
          name='subject'
          type="text"
          placeholder='Subject'
          className='outline-none py-1'
          required
        />
        <textarea
          onChange={changeHandler}
          value={formdata.message}
          name='message'
          rows="10"
          cols="30"
          className='outline-none py-1'
          required
        ></textarea>
        <button type='submit' className='bg-blue-700 text-white rounded-full px-5 py-1 w-fit'>Send</button>
      </form>
    </div>
  )
}

export default SendEmail
