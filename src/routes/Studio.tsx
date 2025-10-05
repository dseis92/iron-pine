import React from 'react'

export default function Studio() {
  return (
    <section className="section py-16">
      <h1 className="font-display text-3xl font-extrabold">The Scent Studio</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="prose prose-invert">
          <p>
            Half retail, half lab. Explore curated fragrances up front, then step to the Blend Bar
            to create a signature formula with our guided process.
          </p>
          <ul>
            <li>Scent Discovery Bar — try profiles by lifestyle</li>
            <li>Blend Bar — personalized formula in 30 minutes</li>
            <li>Refill Program — bring your bottle, save 20%</li>
          </ul>
        </div>
        <div className="rounded-2xl aspect-[4/3] bg-pine/30 ring-1 ring-white/10" />
      </div>
    </section>
  )
}
