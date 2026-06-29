import React from 'react'
import Link from 'next/link'
import {
  RiPulseLine,
  RiCompass3Line,
  RiMacbookLine,
  RiCpuLine,
  RiFireLine,
  RiCheckLine
} from '@remixicon/react'

export default function Projects() {
  const projects = [
    {
      id: 'sentrix',
      icon: RiPulseLine,
      title: 'sentrix',
      desc: 'live metrics dashboard featuring system telemetries, operational state hooks, and high-performance continuous streaming data loops.',
      url: 'https://lrdevstudio.com',
      col: 'md:col-span-4',
      row: 'md:row-span-2',
      isLarge: true,
      preview: (
        <div className="mt-5 rounded-2xl border border-border bg-muted/40 p-4 font-mono text-[11px] text-muted-foreground/80 shadow-inner">
          <div className="flex items-center gap-1.5 text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span>live status feed</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-1.5 w-1/3 rounded bg-primary/20" />
            <div className="h-1.5 w-5/6 rounded bg-muted-foreground/10" />
            <div className="h-1.5 w-2/3 rounded bg-muted-foreground/10" />
          </div>
        </div>
      )
    },
    {
      id: 'starfsh',
      icon: RiCompass3Line,
      title: 'starfsh',
      desc: 'asynchronous data engines built to pipeline variable micro-second updates seamlessly across distributed networks.',
      url: 'https://lrdevstudio.com',
      col: 'md:col-span-2',
    },
    {
      id: 'mac',
      icon: RiMacbookLine,
      title: 'mac simulation',
      desc: 'interactive modern web recreate of macos workflow with full physics modules, system workspaces, and native app containers.',
      url: 'https://lrdevstudio.com',
      col: 'md:col-span-2',
    },
    {
      id: 'ultragpt',
      icon: RiCpuLine,
      title: 'ultragpt',
      desc: 'intelligent ai assistant platform packed with vectorized history logs, custom prompt routing, and instant markdown output stream setups.',
      url: 'https://lrdevstudio.com',
      col: 'md:col-span-4 md:row-span-4',
      isLarge: false,
      features: ['openai models', 'vector arrays', 'streaming layouts', 'secure inputs']
    },
    {
      id: 'campfire',
      icon: RiFireLine,
      title: 'campfire',
      desc: 'real-time multiplayer collaborative whiteboards supporting complex persistence pipelines for remote dev workspaces.',
      url: 'https://lrdevstudio.com',
      col: 'md:col-span-2 md:row-span-4',
    }
  ]

  return (
    <section id="projects" className="w-full">
      <div className="flex flex-col gap-2 mb-12">
        <span className="text-xs font-semibold text-primary tracking-wider">product catalog</span>
        <h2 className="text-3xl font-extrabold tracking-tight">featured applications</h2>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
          a showcase of production builds i engineered, optimized, and hosted. click any box to jump right into the active live software deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-auto gap-5">
        {projects.map((p) => {
          const Icon = p.icon
          return (
            <Link
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group bg-card p-6 rounded-3xl border border-border hover:border-primary/40 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md ${p.col || ''} ${p.row || ''}`}
            >
              <div className="w-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors border border-border/40">
                  <Icon size={18} />
                </div>
                
                <h3 className={`font-bold mt-4 text-foreground flex items-center justify-between group-hover:text-primary transition-colors ${p.isLarge ? 'text-xl' : 'text-base'}`}>
                  <span>{p.title}</span>
                  <span className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">&rarr;</span>
                </h3>
                
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground font-normal">
                  {p.desc}
                </p>
              </div>

              {p.features && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.features.map((feat) => (
                    <span key={feat} className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[10px] text-muted-foreground font-medium">
                      <RiCheckLine size={10} className="text-primary" />
                      {feat}
                    </span>
                  ))}
                </div>
              )}

              {p.preview}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
