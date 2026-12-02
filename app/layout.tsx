import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-poppins' })
export const metadata: Metadata = {
  title: { default: 'Talent A Chiradza | Software Engineer & ICT Educator', template: '%s | Talent A Chiradza' },
  description: 'I build thoughtful websites and web applications, and help people grow their digital skills. Based in Harare, Zimbabwe.',
  openGraph: { title: 'Talent A Chiradza | Software Engineer & ICT Educator', description: 'Thoughtful digital work and practical technology education from Harare, Zimbabwe.', type: 'website' },
}
export const viewport: Viewport = { themeColor: '#f1f1f1' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={poppins.variable}><SiteHeader />{children}<SiteFooter /></body></html>
}
