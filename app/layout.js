import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Mutiah Arinil Fayza — Portfolio',
  description: 'Informatics Engineering Student @ UNHAS | Data, AI & Web Development Enthusiast',
  keywords: ['Mutiah', 'Portfolio', 'UNHAS', 'Informatics', 'AI', 'Web Development'],
  openGraph: {
    title: 'Mutiah Arinil Fayza — Portfolio',
    description: 'Informatics Engineering Student @ UNHAS | Data, AI & Web Development Enthusiast',
    url: 'https://your-portfolio.example',
    siteName: 'Mutiah Portfolio',
  },
  robots: {
    index: true,
    follow: true
  },
  themeColor: '#0b1226'
}

export default function RootLayout({ children }){
  return (
    <html lang="id">
      <body className="text-slate-200 bg-deepblue">
        <a href="#main-content" className="sr-only focus:not-sr-only px-4 py-2">Skip to content</a>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main id="main-content" className="flex-1 container mx-auto px-4 py-8">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
