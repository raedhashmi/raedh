'use client'

import Link from 'next/link'
import { useState } from 'react'
import { RiMailLine, RiArrowRightLine, RiGithubLine } from '@remixicon/react'
import { Button } from './button'
import { InputGroup, InputGroupInput, InputGroupAddon } from './input-group'

export default function CTA() {
  const [email, setEmail] = useState('')

  return (
    <section id="contact" className="w-full">
      <div className="relative px-6 py-14 text-center md:px-16 md:py-20 rounded-xl border border-primary bg-background overflow-hidden">
        
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-1/2 h-58 w-96 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />

        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <h2 className="text-balance text-3xl font-bold md:text-5xl">
            let&apos;s build software together
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-foreground/70 leading-relaxed">
            paste your email address below to send me an invitation. i build high-performance full-stack apps and design scalable backends.
          </p>

          <div className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <InputGroup>
              <InputGroupInput onChange={(e) => setEmail(e.target.value)} placeholder="example@domain.com" />
              <InputGroupAddon>
                <RiMailLine />
              </InputGroupAddon>
            </InputGroup>
            <Link href={`mailto:raedhashmi15@://gmail.com raedh, reach out to me at ${email}`}><Button className="shrink-0 px-6 transition-all duration-200 hover:scale-101 shadow-[8px] hover:shadow-primary sm:w-auto">
              Send
              <RiArrowRightLine size={16} />
            </Button></Link>
          </div>

          <p className="mt-4 text-xs text-foreground/50">typically responding within 24 hours &middot; open to software collaborations</p>
        </div>
      </div>
    </section>
  )
}
