import React from 'react'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5">
      <div className="section py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h4 className="font-display font-bold">Iron Pine Fragrances</h4>
          <p className="text-bone/70 text-sm mt-2">
            The Modern Man’s Scent Lab. Crafted for Confidence.
          </p>
        </div>
        <div>
          <h5 className="text-sm font-semibold mb-2">Visit</h5>
          <p className="text-bone/70 text-sm">
            Downtown Wausau, WI<br/>By appointment & pop-ups
          </p>
        </div>
        <div>
          <h5 className="text-sm font-semibold mb-2">Follow</h5>
          <p className="text-bone/70 text-sm">Instagram · TikTok · Facebook</p>
        </div>
      </div>
      <div className="section py-6 text-xs text-bone/60 border-t border-white/5">
        © {new Date().getFullYear()} Iron Pine Fragrances. All rights reserved.
      </div>
    </footer>
  )
}
