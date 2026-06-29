import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <nav className='flex fixed top-6 inset-x-14 p-4 px-12 z-100 items-center justify-between rounded-2xl border border-primary bg-card/20 backdrop-blur-xs shadow-[0_5px_80px_-30px_rgba(255,255,255,1)]'>
      <Link href={'/'} className='text-xl font-light text-foreground/80 hover:text-foreground border-b border-transparent hover:border-primary hover:primary transition-all duration-300'>raedh</Link>
      <div className='flex flex-row gap-4'>
        <Link href={'#about'} className='text-foreground/80 transition duration-300 hover:text-primary hover:-translate-y-1'>about me</Link>
        <Link href={'#projects'} className='text-foreground/80 transition duration-300 hover:text-primary hover:-translate-y-1'>projects</Link>
        <Link href={'#contact'} className='text-foreground/80 transition duration-300 hover:text-primary hover:-translate-y-1'>contact</Link>
      </div>
    </nav>
  )
}
