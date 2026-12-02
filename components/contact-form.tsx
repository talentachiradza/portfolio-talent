'use client'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
export function ContactForm() {
  const [opened, setOpened] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (form.get('website')) return
    const subject = String(form.get('subject') || '')
    const body = `Hello Talent,\n\n${String(form.get('message') || '')}\n\nFrom: ${String(form.get('name') || '')}\nEmail: ${String(form.get('email') || '')}`
    window.location.href = `mailto:talentachiradza@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }
  return <form className="contact-form" onSubmit={submit}><h2>Send a note.</h2><p>This opens your email app with the details below. Your message isn&apos;t sent until you send it there.</p><div className="form-two"><label>Name<input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" /></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" /></label></div><label>Subject<input name="subject" required maxLength={150} placeholder="What is this about?" /></label><label>Message<textarea name="message" required maxLength={5000} rows={5} placeholder="Tell me a little about what you have in mind." /></label><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div><button className="button button-primary" type="submit">Open email draft <ArrowUpRight size={17} /></button>{opened && <p className="form-note" role="status">Your email draft is ready to send in your email app.</p>}</form>
}
