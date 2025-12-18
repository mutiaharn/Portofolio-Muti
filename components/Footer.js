export default function Footer(){
  return (
    <footer className="border-t border-slate-700 py-6 mt-12">
      <div className="container mx-auto px-4 text-sm text-slate-400 flex items-center justify-between">
        <span>© {new Date().getFullYear()} Mutiah Arinil Fayza — UNHAS</span>
        <div className="flex gap-4">
          <a href="#projects" className="hover:text-pink-500">Projects</a>
          <a href="#contact" className="hover:text-pink-500">Contact</a>
        </div>
      </div>
    </footer>
  )
}
