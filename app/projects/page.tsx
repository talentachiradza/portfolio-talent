import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'
import { projects } from '@/lib/portfolio'

export const metadata = { title: 'Projects' }
export default function ProjectsPage() { return <main className="shell page-section"><Reveal><p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p><div className="page-heading"><h1>Made with<br /><em>purpose.</em></h1><p>A collection of projects close to my work, my community, and the things I care about.</p></div></Reveal><div className="project-grid all-projects">{projects.map((project, index) => <Reveal delay={index * 0.08} key={project.slug}><ProjectCard project={project} /></Reveal>)}</div></main> }
