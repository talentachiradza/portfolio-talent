import Link from 'next/link'
import { ArrowUpRight, GitBranch, MessageCircle } from 'lucide-react'
import { github, linkedin, whatsapp } from '@/lib/portfolio'

export function SiteFooter() {
  return <><section className="footer-cta"><div className="shell footer-cta-inner"><div><p className="eyebrow light">HAVE SOMETHING IN MIND?</p><h2>Let&apos;s make something<br /><em>worthwhile.</em></h2></div><Link className="button button-light" href="/contact">Start a conversation <ArrowUpRight size={18} /></Link></div></section>
    <footer className="site-footer"><div className="shell"><div className="footer-top"><div><Link className="footer-logo" href="/">TALENT CHIRADZA<span>.</span></Link><p>Thoughtful digital work, from Harare to wherever you are.</p></div><div className="footer-links"><a href={github} target="_blank" rel="noreferrer"><GitBranch size={16} /> View my GitHub <ArrowUpRight size={14} /></a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a><a href="mailto:talentachiradza@gmail.com">Email <ArrowUpRight size={14} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Talent A Chiradza</span><span>Designed with purpose in Harare, Zimbabwe.</span><Link href="/admin">Admin</Link></div></div></footer>
    <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with me on WhatsApp"><MessageCircle size={21} /></a></>
}
