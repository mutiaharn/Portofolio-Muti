"use client"
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Header(){
  return (
    <header className="w-full border-b border-slate-700 py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link href="#" className="font-semibold text-lg">Mutiah Arinil Fayza</Link>
        <nav className="flex items-center gap-6">
          <a href="#projects" className="hidden md:inline text-sm hover:text-pink-500">Projects</a>
          <a href="#contact" className="hidden md:inline text-sm hover:text-pink-500">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
