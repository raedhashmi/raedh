'use client'

import React from 'react'
import { 
  RiCodeSSlashLine, 
  RiTimeZoneLine, 
  RiFocus2Line, 
  RiHeart3Line 
} from '@remixicon/react'

export default function About() {
  const blocks = [
    {
      id: 'story',
      icon: RiCodeSSlashLine,
      title: 'my background',
      desc: 'i am a 13-year-old developer obsessed with turning complex logic into running software. i started programming with automation scripts and fell in love with web apps. now i spend my time building full-stack products with fast frameworks.',
      col: 'md:col-span-4',
      row: 'md:row-span-2'
    },
    {
      id: 'philosophy',
      icon: RiFocus2Line,
      title: 'code philosophy',
      desc: 'clean layout patterns over clutter. readable variable naming over clever hacks. i write web tools that are easy to look at and fast to load.',
      col: 'md:col-span-2',
    },
    {
      id: 'routine',
      icon: RiTimeZoneLine,
      title: 'current targets',
      desc: 'constantly diving deeper into database scalability models, real-time message stream synchronizations, and custom ai prompt engineering configurations.',
      col: 'md:col-span-2',
    },
    {
      id: 'interests',
      icon: RiHeart3Line,
      title: 'outside coding',
      desc: 'when my editor is closed, i enjoy tweaking hardware builds, analyzing UI designs, and brainstorming new open-source system solutions with creators.',
      col: 'md:col-span-6',
    }
  ]

  return (
    <section id="about" className="w-full">
      <div className="flex flex-col gap-2 mb-12">
        <span className="text-xs font-semibold text-primary tracking-wider">biography</span>
        <h2 className="text-3xl font-extrabold tracking-tight">behind the screens</h2>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
          a brief look into who i am, how i approach system engineering, and what drives my development workflow.
        </p>
      </div>

      {/* bento grid canvas */}
      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-auto gap-5">
        {blocks.map((b) => {
          const Icon = b.icon
          return (
            <div
              key={b.id}
              className={`bg-card p-6 rounded-3xl border border-border flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 ${b.col || ''} ${b.row || ''}`}
            >
              <div className="w-full">
                {/* icon container */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground border border-border/40">
                  <Icon size={18} />
                </div>
                
                {/* grid item title */}
                <h3 className="font-bold mt-4 text-foreground text-base tracking-tight">
                  {b.title}
                </h3>
                
                {/* description */}
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground font-normal">
                  {b.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
