import React from 'react'

export default function CustomBlend() {
  return (
    <section className="section py-16">
      <h1 className="font-display text-3xl font-extrabold">Custom Blend Session</h1>
      <p className="text-bone/80 mt-2 max-w-2xl">
        A 30-minute guided session at our Scent Lab. We’ll dial in your Base, Heart, and Top notes
        and bottle your signature formula. Your blend is saved for easy refills.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {['Base', 'Heart', 'Top'].map((tier) => (
          <div key={tier} className="card p-6">
            <h3 className="font-semibold">{tier} Notes</h3>
            <p className="text-sm text-bone/70 mt-1">
              {tier === 'Base'
                ? 'Sandalwood, Vetiver, Cedar'
                : tier === 'Heart'
                ? 'Amber, Spice, Leather'
                : 'Bergamot, Citrus, Green'}
            </p>
          </div>
        ))}
      </div>

      <form className="mt-10 card p-6 grid gap-4 max-w-xl">
        <label className="text-sm">Preferred vibe</label>
        <select className="bg-charcoal/60 rounded-lg border-white/10">
          <option>Clean & Fresh</option><option>Spiced & Warm</option>
          <option>Woody & Earthy</option><option>Bold & Night</option>
        </select>
        <label className="text-sm">When will you wear it?</label>
        <select className="bg-charcoal/60 rounded-lg border-white/10">
          <option>Workday</option><option>Weekend</option><option>Evening</option>
        </select>
        <button className="btn mt-2" type="button">Request Appointment</button>
      </form>
    </section>
  )
}
