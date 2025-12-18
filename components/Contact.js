"use client"
import { useState } from 'react'

export default function Contact(){
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="mt-6">
      <h2 className="text-2xl font-semibold mb-4">Contact</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-glass p-6 rounded-lg">
          <h3 className="font-semibold">Get in touch</h3>
          <p className="mt-2 text-slate-300">I'm open to collaboration, internships, and freelance projects. Send me an email and I'll reply as soon as possible.</p>
          <p className="mt-4 text-sm">Email: <a href="mailto:mutiah@example.com" className="text-pink-500">mutiah@example.com</a></p>
        </div>
        <form onSubmit={(e)=>{ e.preventDefault(); setSubmitted(true) }} className="card-glass p-6 rounded-lg">
          {submitted ? (
            <p>Thanks! Your message has been noted. I'll get back to you soon.</p>
          ) : (
            <>
              <label className="block text-sm">Name
                <input type="text" required className="w-full mt-2 p-2 rounded bg-transparent border border-slate-700" />
              </label>
              <label className="block text-sm mt-3">Message
                <textarea required className="w-full mt-2 p-2 rounded bg-transparent border border-slate-700" rows={4}></textarea>
              </label>
              <button type="submit" className="mt-4 px-4 py-2 bg-pink-500 rounded text-black">Send Message</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}
