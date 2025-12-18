"use client"
import { useState } from 'react'
import { PROJECTS } from '../lib/projects'
import ProjectCard from './ProjectCard'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = ['All', 'Artificial Intelligence & Computer Vision', 'Deep Learning', 'Mobile & Web Development', 'UI/UX Design', 'Theory & Simulation']

export default function Portfolio(){
  const [cat, setCat] = useState('All')
  const filtered = cat === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === cat)

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-2xl font-semibold mb-4">Portfolio</h2>
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(c=> (
          <button key={c} onClick={()=>setCat(c)} className={`px-3 py-1 rounded ${c===cat ? 'bg-pink-500 text-black' : 'bg-white/3'}`}>{c}</button>
        ))}
      </div>
      <AnimatePresence mode="popLayout">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(p=> (
            <motion.div key={p.id} layout>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
