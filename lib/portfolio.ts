export const github = 'https://github.com/talentachiradza'
export const linkedin = 'https://www.linkedin.com/in/talent-a-chiradza-9998a12b8'
export const whatsapp = 'https://wa.me/263712272508'

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  url: string
  number: string
}

export const projects: Project[] = [
  { slug: 'dzikwa-trust', title: 'Dzikwá Trust', category: 'Community & education', description: 'A digital home for an organisation supporting orphans and vulnerable children in Zimbabwe.', url: 'https://dzikwatrust.org/', number: '01' },
  { slug: 'primescape-paving', title: 'Primescape Paving', category: 'Business & landscaping', description: 'An online presence for my paving and landscaping company, built to connect good work with the people who need it.', url: 'https://primescapepaving.com/', number: '02' },
  { slug: 'dzikwa-ict', title: 'Dzikwá ICT', category: 'Technology & learning', description: 'A digital project connected to the work and community of Dzikwá Trust.', url: 'https://ict.dzikwatrust.org/', number: '03' },
]
