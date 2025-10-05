import React from 'react'
import Hero from '../components/Hero'
import { scents } from '../data/products'
import ProductCard from '../components/ProductCard'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section py-16">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl md:text-3xl font-bold">Signature Scents</h2>
          <Link to="/scents" className="text-amber">View all →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {scents.slice(0,3).map((s) => <ProductCard key={s.id} item={s} />)}
        </div>
      </section>

      <section className="section py-16">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div className="card p-8">
            <h3 className="font-display text-2xl font-bold">The Discovery Set</h3>
            <p className="text-bone/80 mt-2">
              Five minis to explore your profile. Includes a $15 credit toward a full bottle.
            </p>
            <button className="btn mt-6">Get the Set — $25</button>
          </div>
          <div className="rounded-2xl aspect-[4/3] bg-pine/30 ring-1 ring-white/10" />
        </div>
      </section>
    </>
  )
}
