"use client"
import { motion } from 'framer-motion'

export default function Academic(){
  return (
    <section aria-labelledby="academic" className="">
      <motion.div initial={{opacity:0, y:10}} whileInView={{opacity:1, y:0}} viewport={{once:true}} className="card-glass p-6 rounded-lg">
        <h2 id="academic" className="text-2xl font-semibold">Academic</h2>
        <p className="mt-3 text-slate-300">Mahasiswa Semester 5 — Teknik Informatika, Universitas Hasanuddin (UNHAS). Fokus pada pengembangan sistem cerdas dan rekayasa perangkat lunak. Aktif mengerjakan proyek terkait Computer Vision, Deep Learning, dan pengembangan web.</p>
      </motion.div>
    </section>
  )
}
