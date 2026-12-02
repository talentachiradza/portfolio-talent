import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-react'
import { github, projects } from '@/lib/portfolio'
import { ProjectCard } from '@/components/project-card'

export async function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return <main className="shell page-section"><Link className="back-link" href="/projects"><ArrowLeft size={16} /> All projects</Link><div className="detail-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> {project.number} / {project.category}</p><h1>{project.title}<em>.</em></h1></div><p>{project.description}</p></div><div className="detail-grid"><ProjectCard project={project} /><div className="detail-aside"><p className="eyebrow">ABOUT THIS PROJECT</p><h2>A closer look.</h2><p>{project.description}</p><div className="detail-meta"><span>MY ROLE</span><strong>Project details to be added</strong></div><div className="detail-meta"><span>TECHNOLOGY</span><strong>Project details to be added</strong></div><div className="stack-actions"><a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={17} /></a><a className="text-link" href={github} target="_blank" rel="noreferrer"><GitBranch size={18} /> View my GitHub <ArrowUpRight size={15} /></a></div></div></div></main>
}
