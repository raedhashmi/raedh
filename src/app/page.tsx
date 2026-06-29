import React from 'react'
import Hero from '@/components/ui/hero'
import Navbar from '@/components/ui/navbar'
import Projects from '@/components/ui/projects'
import CTA from '@/components/ui/cta'
import Footer from '@/components/ui/footer'
import About from '@/components/ui/about'

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="grid grid-cols-1 gap-10 pt-32 px-14 min-h-screen">
        <Hero />
        <About />
        <Projects />
        <CTA />
      </main>

      <Footer />
    </>
  )
}
