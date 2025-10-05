import { NavLink } from 'react-router-dom'
import React from 'react'

interface LinkItemProps {
  to: string
  children: React.ReactNode
}

const LinkItem = ({ to, children }: LinkItemProps) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-lg text-sm font-medium ${
        isActive ? 'bg-amber text-charcoal' : 'text-bone/80 hover:text-bone'
      }`
    }
  >
    {children}
  </NavLink>
)

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-charcoal/70 border-b border-white/5">
      <div className="section flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-pine/80 ring-1 ring-white/10" />
          <div className="font-display text-lg tracking-wide">IRON PINE</div>
        </div>
        <nav className="flex items-center gap-1">
          <LinkItem to="/">Home</LinkItem>
          <LinkItem to="/scents">Scents</LinkItem>
          <LinkItem to="/custom-blend">Custom Blend</LinkItem>
          <LinkItem to="/studio">Studio</LinkItem>
          <LinkItem to="/about">About</LinkItem>
          <LinkItem to="/contact">Contact</LinkItem>
        </nav>
      </div>
    </header>
  )
}
