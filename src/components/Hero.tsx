import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="section py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <h1 className="font-display text-4xl/tight md:text-6xl font-extrabold">
            The Modern Man’s <span className="text-amber">Scent Lab</span>
          </h1>
          <p className="mt-5 text-bone/80 max-w-xl">
            Discover, test, and customize colognes tailored to your lifestyle.
            Blend your signature formula in-studio or start with our curated line.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/custom-blend" className="btn">Book a Blend Session</Link>
            <Link to="/scents" className="btn-outline">Shop Scents</Link>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl bg-pine/30 ring-1 ring-white/10 shadow-soft" />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-amber/10 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
