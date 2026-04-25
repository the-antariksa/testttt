'use client'

import { Preloader }    from '@/sections/Preloader'
import { Hero }         from '@/sections/Hero'
import { Showreel }     from '@/sections/Showreel'
import { Upscale }      from '@/sections/Upscale'
import { Storytelling } from '@/sections/Storytelling'
import { Portfolio }    from '@/sections/Portfolio'


import { Clients }      from '@/sections/Clients'
import { Contact }      from '@/sections/Contact'
import { Footer }       from '@/sections/Footer'

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <Showreel />
      <Upscale />
      <Storytelling />
      <Portfolio />


      <Clients />
      <Contact />
      <Footer />
    </main>
  )
}
