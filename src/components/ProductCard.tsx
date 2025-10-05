import React from 'react'

export interface Product {
  id: string
  name: string
  notes: string
  price: number
}

interface Props {
  item: Product
}

export default function ProductCard({ item }: Props) {
  return (
    <article className="card p-5 hover:translate-y-[-2px] transition">
      <div className="aspect-square rounded-xl bg-pine/30 ring-1 ring-white/10 mb-4" />
      <h3 className="font-semibold">{item.name}</h3>
      <p className="text-sm text-bone/70 mt-1">{item.notes}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-semibold">${item.price}</span>
        <button className="btn text-sm">Add to Cart</button>
      </div>
    </article>
  )
}
