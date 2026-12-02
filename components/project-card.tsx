'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { github, type Project } from '@/lib/portfolio'

export function ProjectCard({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  return <article className="project-card"><Link href={`/projects/${project.slug}`} className="project-image" aria-label={`Read about ${project.title}`}>
    <div className="project-fallback"><span>{project.title}</span><small>{new URL(project.url).hostname}</small></div>
    {!failed && <img src={`https://api.microlink.io/?url=${encodeURIComponent(project.url)}&screenshot=true&meta=false&embed=screenshot.url`} alt={`Homepage preview of ${project.title}`} onError={() => setFailed(true)} loading="lazy" />}
    <span className="image-arrow"><ArrowUpRight size={19} /></span>
  </Link><div className="project-info"><div><p className="project-category">{project.number} / {project.category}</p><Link href={`/projects/${project.slug}`}><h3>{project.title}</h3></Link><p>{project.description}</p></div><a className="project-github" href={github} target="_blank" rel="noreferrer" aria-label={`View my GitHub profile for ${project.title}`}><GitBranch size={18} /></a></div></article>
}
