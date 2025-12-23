import React from 'react'
import { useState } from 'react'

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }
  
  return (
    <div className='flex items-center justify-center w-screen h-screen'>
<div className='border-2 rounded-xl p-20 border-emerald-600'>
  <form onSubmit={(e)=> {submitHandler(e)}} className='flex justify-center items-center flex-col'>
    <input
    value={email} onChange={(e)=>{
      setEmail(e.target.value)
    }} required className='border-2 outline-none bg-transparent border-emerald-600 text-lg font-medium px-6 py-2 rounded-full placeholder:text-gray-400' type="email" placeholder='Enter your email' />
    <input  value={password} onChange={(e)=>{
      setPassword(e.target.value)
    }} required className='border-2 outline-none bg-transparent border-emerald-600 text-lg font-medium px-6 py-2 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='Enter password' />
    <button className='mt-7 text-white border-none outline-none font-semibold hover:bg-emerald-700 bg-emerald-600 text-lg px-8 py-2 w-full rounded-full placeholder:text-white'>Log in</button>
  </form>

</div>
    </div>
  )
}

export default Login

