import React from 'react'
import Link from 'next/link';


const Navbar = () => {
  return (
    <div className='bg-pink-500 h-20 w-full flex justify-between align-center text-2xl px-6'>
      <h1>Navbar</h1>
      <div className='flex gap-10'>
       <Link href='/'>Home</Link>
       <Link href='/about'>ABOUT</Link>
       <Link href='/posts'>POSTS</Link>
      </div>
    </div>
  )
}

export default Navbar
