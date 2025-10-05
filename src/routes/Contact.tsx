import React from 'react'

export default function Contact() {
  return (
    <section className="section py-16">
      <h1 className="font-display text-3xl font-extrabold">Get in Touch</h1>
      <form className="card p-6 mt-6 grid gap-4 max-w-xl" onSubmit={(e)=>e.preventDefault()}>
        <input className="bg-charcoal/60 rounded-lg border-white/10" placeholder="Name" />
        <input type="email" className="bg-charcoal/60 rounded-lg border-white/10" placeholder="Email" />
        <textarea rows={4} className="bg-charcoal/60 rounded-lg border-white/10" placeholder="Message" />
        <button className="btn">Send</button>
      </form>
    </section>
  )
}
