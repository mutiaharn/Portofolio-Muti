"use client"
import { motion } from 'framer-motion'
import { GitHub, FileText } from 'lucide-react'

export default function ProjectCard({p}){
  return (
    <motion.article whileHover={{ y: -6 }} className="card-glass p-4 rounded-lg">
      <h3 className="font-semibold">{p.title}</h3>
      <p className="text-sm mt-2 text-slate-300">{p.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {p.stack.map(s=> <span key={s} className="text-xs px-2 py-1 bg-white/3 rounded">{s}</span>)}
      </div>
      <div className="mt-4 flex items-center gap-3">
        {p.repo && <a aria-label={`Repository of ${p.title}`} href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded hover:bg-slate-700"><GitHub size={14}/> Repository</a>}
        {p.figma && <a aria-label={`Design file for ${p.title}`} href={p.figma} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 rounded hover:bg-slate-700">Design</a>}
        <a aria-label={`Laporan PDF untuk ${p.title}`} href={p.report} className="inline-flex items-center gap-2 px-3 py-1 bg-pink-500 text-black rounded"><FileText size={14}/> Laporan PDF</a>
      </div>
    </motion.article>
  )
}
