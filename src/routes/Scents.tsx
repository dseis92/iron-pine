import React from 'react'
import { scents } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Scents() {
  return (
    <section className="section py-16">
      <h1 className="font-display text-3xl font-extrabold">Shop Scents</h1>
      <p className="text-bone/70 mt-2">Curated for daily wear, nights out, and the in-between.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {scents.map((s) => <ProductCard key={s.id} item={s} />)}
      </div>
    </section>
  )
}
