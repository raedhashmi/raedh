import React from 'react'

export default function Footer() {
  return (
    <footer className='mt-10 px-16 py-10 border-t border-border text-sm text-muted-foreground'>
      <div className='container mx-auto flex flex-col items-center justify-between gap-2 md:flex-row'>
        <p>© {new Date().getFullYear()} raedh. All rights reserved.</p>
        <div className='flex items-center gap-4'>
          <a href='/about' className='hover:text-primary'>About</a>
          <a href='/contact' className='hover:text-primary'>Contact</a>
          <a href='/privacy' className='hover:text-primary'>Privacy</a>
        </div>
      </div>
    </footer>
  )
}
