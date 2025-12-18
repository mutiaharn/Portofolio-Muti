"use client"
import { motion } from 'framer-motion'

const SKILLS = [
  {name:'Python (AI/ML)'},
  {name:'JavaScript (Next.js)'},
  {name:'PHP'},
  {name:'Flutter'},
  {name:'MySQL'},
  {name:'Figma'},
  {name:'Git'}
]

export default function Skills(){
  return (
    <section aria-labelledby="skills">
      <h2 id="skills" className="text-2xl font-semibold mb-4">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SKILLS.map((s, i)=> (
          <motion.div key={s.name} initial={{opacity:0, y:6}} whileInView={{opacity:1, y:0}} className="card-glass p-4 rounded-lg text-sm">
            <p className="font-medium">{s.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
