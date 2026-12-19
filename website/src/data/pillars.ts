export type PillarId = 'build' | 'intelligence' | 'transform'

export interface Pillar {
  id: PillarId
  label: string
  title: string
  blurb: string
  audience: string
  capabilities: string[]
  accent: string
}

export const PILLARS: Pillar[] = [
  {
    id: 'build',
    label: 'Build',
    title: 'Digital Product & Software Engineering',
    blurb:
      'Custom software, websites, mobile apps, SaaS products and MVPs — engineered from architecture to launch.',
    audience: 'Startups & growing businesses',
    capabilities: ['Custom software', 'Web & mobile apps', 'SaaS & MVPs', 'APIs & integrations'],
    accent: '#3d7bff',
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    title: 'AI & Intelligent Solutions',
    blurb:
      'Generative AI applications, agents, workflow automation and enterprise AI integration, designed around real operations.',
    audience: 'Businesses & enterprises',
    capabilities: ['Generative AI apps', 'AI agents', 'Intelligent automation', 'Data & analytics'],
    accent: '#8b7cff',
  },
  {
    id: 'transform',
    label: 'Transform',
    title: 'Government & Enterprise Technology',
    blurb:
      'Institutional platforms, IT implementation, system modernization and tender-based technology delivery.',
    audience: 'Enterprises, institutions & public sector',
    capabilities: ['Digital platforms', 'Legacy modernization', 'IT implementation', 'Tender-based delivery'],
    accent: '#5fd1ff',
  },
]
