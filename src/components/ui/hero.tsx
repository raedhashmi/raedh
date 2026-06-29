'use client'

import Link from 'next/link'

export default function Hero() {
  const customProjects = [
    { title: 'sentrix', url: 'https://sentrix.lrdevstudio.com', desc: 'a mimic of the linux terminal.' },
    { title: 'starfsh', url: 'https://starfsh.lrdevstudio.com', desc: 'an app built to regenrate code and assist in code.' },
    { title: 'mac simulation', url: 'https://mac.lrdevstudio.com', desc: 'macos operating desktop recreate.' },
    { title: 'ultragpt', url: 'https://ultragpt.lrdevstudio.com', desc: 'smart ai conversation dashboard.' },
    { title: 'campfire', url: 'https://campfire.lrdevstudio.com', desc: 'live real-time messaging app.' }
  ]

  return (
    <div className='w-full grid grid-cols-1 lg:grid-cols-5 gap-6 items-center'>
      
      <div className='lg:col-span-3 flex flex-col justify-between p-8 rounded-3xl border border-border shadow-sm gap-8'>
        <div className='flex flex-col gap-3'>
          <p className='text-xs font-semibold text-primary uppercase tracking-wider'>welcome to my portfolio</p>
          <h1 className='text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]'>
            <span className='text-primary'>full-stack dev</span> & systems builder.
          </h1>
          <p className='text-md text-muted-foreground leading-relaxed mt-2 max-w-md'>
            hi, i am a 13-year-old programmer building scalable, high-performance web systems with modern code stacks. focusing on clean apps, smooth user interfaces, and fast backends.
          </p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <span className='text-xs bg-muted px-3 py-1.5 rounded-full text-muted-foreground'>next.js, react & typescript</span>
          <span className='text-xs bg-muted px-3 py-1.5 rounded-full text-muted-foreground'>python & flask API pipelines</span>
          <span className='text-xs bg-muted px-3 py-1.5 rounded-full text-muted-foreground'>database setup & cloud hosting</span>
        </div>
      </div>

      <div className='lg:col-span-2 flex flex-col p-8 rounded-3xl border border-border shadow-sm'>
        <div className='mb-6'>
          <h2 className='text-sm font-bold text-foreground mb-1'>live software apps</h2>
          <p className='text-xs text-muted-foreground'>click below to experience my deployed software projects online.</p>
        </div>

        <div className='flex flex-col gap-2.5 flex-1 justify-center'>
          {customProjects.map((project) => (
            <Link 
              key={project.title}
              href={project.url} 
              target='_blank' 
              rel='noopener noreferrer'
              className='flex items-center justify-between p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-muted/40 transition-all'
            >
              <div className='flex flex-col gap-0.5'>
                <span className='text-sm font-bold text-foreground group-hover:text-primary transition-colors'>{project.title}</span>
                <span className='text-[11px] text-muted-foreground tracking-tight'>{project.desc}</span>
              </div>
              <span className='text-xs text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all'>&rarr;</span>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
