"use client"
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle(){
  const [theme, setTheme] = useState('dark')

  useEffect(()=>{
    const t = localStorage.getItem('theme') || 'dark'
    setTheme(t)
    if(t === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  },[])

  function toggle(){
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    if(next === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', next)
  }

  return (
    <button aria-label="Toggle theme" onClick={toggle} className="p-2 rounded-md bg-white/3">
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
