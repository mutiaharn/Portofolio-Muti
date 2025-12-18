"use client"
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section className="py-12">
      <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{duration:0.6}}>
          <p className="text-sm text-pink-acc mb-2 font-medium">Hi, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Mutiah Arinil Fayza Nusar</h1>
          <p className="mt-4 text-slate-300 max-w-xl">Informatics Engineering Student @ UNHAS | Data, AI & Web Development Enthusiast</p>
          <div className="mt-6 flex gap-4">
            <a href="#projects" className="px-4 py-2 rounded-md bg-pink-500 text-black font-semibold shadow-soft">View Projects</a>
            <a href="#contact" className="px-4 py-2 rounded-md border border-slate-600">Contact Me</a>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{duration:0.6}} className="card-glass p-6 rounded-lg shadow-soft">
          <h3 className="font-semibold">About Me</h3>
          <p className="mt-3 text-slate-300 text-sm">Saya seorang mahasiswa Teknik Informatika Semester 5 di Universitas Hasanuddin dengan fokus pada pengembangan sistem cerdas, computer vision, dan web development. Memiliki pengalaman praktis pada proyek AI, mobile, dan sistem informasi.</p>
          <ul className="mt-4 text-sm space-y-2">
            <li>🔬 Fokus: Data, AI & Web Development</li>
            <li>📚 Semester 5 — Teknik Informatika, UNHAS</li>
            <li>💬 Bahasa: Indonesian / English</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
