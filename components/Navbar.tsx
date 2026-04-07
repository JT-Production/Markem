"use client"
import Link from 'next/link'
import React from 'react'
import logo from '../public/images/logo.svg'
import Image from 'next/image'
import { HiOutlineMenuAlt2 } from 'react-icons/hi'
import { IoCloseOutline } from 'react-icons/io5'

function Navbar() {
  const [toggled, setToggled] = React.useState(false);
  return (
   <div className='absolute  top-0 w-full z-50'>
     <div className={'px-8 py-6  flex justify-between items-center  ' }>
        <Link href={"/"}><Image src={logo} alt='logo' width={1000} height={1000} className='w-36'/></Link>
        <div className={`md:block hidden`}>
            <Link href={"#"} className='mx-4 text-white hover:text-indigo-500 ease-in-out transition-all duration-700'>About</Link>
            <Link href={"#"} className='mx-4 text-white hover:text-indigo-500 ease-in-out transition-all duration-700'>Services</Link>
            <Link href={"#"} className='mx-4 text-white hover:text-indigo-500 ease-in-out transition-all duration-700'>Testimonial</Link>
            <Link href={"#"} className='mx-4 text-white hover:text-indigo-500 ease-in-out transition-all duration-700'>Contact</Link>
        </div>
        <div className='md:block hidden'>
            <Link href={"#"} className='bg-indigo-500 text-white px-6 py-4  hover:bg-indigo-800  ease-in-out transition-all duration-700'>Schedule a call</Link>
        </div>
        <button className='text-white z-50 md:hidden block' onClick={()=> setToggled(!toggled)}>{!toggled ? <HiOutlineMenuAlt2 className='text-3xl' /> : <IoCloseOutline className='text-3xl' />}</button>

    </div>
    
    <div className={`md:hidden overflow-hidden px-4 ${toggled ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} py-10 flex flex-col bg-[#170939] space-y-5 transition-all duration-700 ease-in-out`}>
      <Link href={"#"} className='mx-4 text-white hover:text-indigo-200 ease-in-out transition-all duration-700'>About</Link>
      <Link href={"#"} className='mx-4 text-white hover:text-indigo-200 ease-in-out transition-all duration-700'>Services</Link>
      <Link href={"#"} className='mx-4 text-white hover:text-indigo-200 ease-in-out transition-all duration-700'>Testimonial</Link>
      <Link href={"#"} className='mx-4 text-white hover:text-indigo-200 ease-in-out transition-all duration-700'>Contact</Link>
      <div>
            <Link href={"#"} className='bg-indigo-500 text-white px-6 py-4  hover:bg-indigo-800  ease-in-out transition-all duration-700'>Schedule a call</Link>
        </div>
    </div>
   </div>
  )
}

export default Navbar