import React from 'react'

const Contact = () => {
  return (
    <div className='flex flex-col items-center h-screen'>
      <h1 className='text-2xl mt-5'>Contact Us</h1>
      <input type="text" placeholder='Name' className='border border-gray-500 w-1/2 p-2 mt-5 rounded-lg'/>
      <input type="email" placeholder='Email' className='border border-gray-500 w-1/2 p-2 mt-5 rounded-lg'/>
      <textarea name="message" id="message" className='border border-gray-500 w-1/2 p-2 mt-5 rounded-lg' rows={1} placeholder='Message'></textarea>
      <button className='bg-blue-500 m-5 p-3 rounded-md'>Submit</button>
    </div>
  )
}

export default Contact
