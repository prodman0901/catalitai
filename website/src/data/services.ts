import type { PillarId } from './pillars'

export interface ServiceCategory {
  id: string
  pillar: PillarId
  icon: string // lucide icon name, resolved in components/icons.ts
  title: string
  summary: string
  items: string[]
  problems: string[]
  deliverables: string[]
  cta: { label: string; type: string }
}

export const SERVICES: ServiceCategory[] = [
  {
    id: 'ai',
    pillar: 'intelligence',
    icon: 'BrainCircuit',
    title: 'AI & Intelligent Solutions',
    summary:
      'Practical AI built into the way your organization already works — from generative AI applications and agents to automation wired into your existing systems.',
    items: [
      'Generative AI applications',
      'AI agents',
      'Intelligent automation',
      'Enterprise AI integrations',
      'Custom AI-powered systems',
    ],
    problems: [
      'Manual, repetitive workflows that slow teams down',
      'Knowledge and documents that are hard to search and use',
      'AI pilots that never reach production or connect to real systems',
    ],
    deliverables: [
      'Use-case assessment and solution architecture',
      'Working AI application or agent integrated with your stack',
      'Evaluation, guardrails and monitoring approach',
      'Documentation and handover',
    ],
    cta: { label: 'Discuss an AI Project', type: 'AI solution' },
  },
  {
    id: 'software',
    pillar: 'build',
    icon: 'Code2',
    title: 'Custom Software Development',
    summary:
      'Software designed around your processes, not the other way round — maintainable, secure and ready to grow with the organization.',
    items: [
      'Business applications',
      'Enterprise software',
      'Backend systems',
      'APIs and integrations',
      'Workflow management platforms',
    ],
    problems: [
      'Off-the-shelf tools that do not fit how you operate',
      'Disconnected systems and manual data re-entry',
      'Approval and workflow processes managed over email and spreadsheets',
    ],
    deliverables: [
      'Requirements and technical specification',
      'Production-ready application and backend services',
      'Documented APIs and integrations',
      'Test coverage, deployment pipeline and handover',
    ],
    cta: { label: 'Discuss Your Project', type: 'Custom software' },
  },
  {
    id: 'web-mobile',
    pillar: 'build',
    icon: 'Smartphone',
    title: 'Web & Mobile Development',
    summary:
      'Fast, accessible websites, web applications and mobile apps that give customers, partners and teams a better way to interact with you.',
    items: [
      'Corporate websites',
      'Web applications',
      'Mobile applications',
      'Customer portals',
      'E-commerce platforms',
    ],
    problems: [
      'An outdated or slow web presence that undersells the business',
      'No self-service channel for customers or partners',
      'Separate web and mobile experiences that feel disjointed',
    ],
    deliverables: [
      'UX flows and responsive interface design',
      'Web and/or mobile application, built and tested',
      'Content management and analytics setup',
      'Launch support and performance review',
    ],
    cta: { label: 'Request a Consultation', type: 'Mobile application' },
  },
  {
    id: 'product',
    pillar: 'build',
    icon: 'Rocket',
    title: 'Product Engineering',
    summary:
      'From first idea to scalable platform. We help founders and product teams define, build and evolve software products.',
    items: [
      'SaaS development',
      'MVP development',
      'Product architecture',
      'Product modernization',
      'End-to-end product development',
    ],
    problems: [
      'An idea that needs a credible first version, quickly',
      'A prototype that has to become a scalable, supportable product',
      'An ageing product that is slow to change',
    ],
    deliverables: [
      'Scoped MVP roadmap and architecture',
      'Working product with multi-user foundations',
      'Technical documentation and CI/CD',
      'Iteration plan for the next releases',
    ],
    cta: { label: 'Build Your MVP', type: 'SaaS / Product development' },
  },
  {
    id: 'strategy',
    pillar: 'build',
    icon: 'Compass',
    title: 'Product Strategy & Go-to-Market',
    summary:
      'Clarity before code. Product management, business planning and go-to-market strategy that turn an idea into something customers will adopt.',
    items: [
      'Product management',
      'Product strategy & roadmap',
      'Business planning',
      'Go-to-market strategy',
      'Positioning & launch planning',
    ],
    problems: [
      'An idea without a clear market, audience or business model',
      'Features built without a roadmap or priorities',
      'A finished product with no plan to reach customers',
    ],
    deliverables: [
      'Product vision, roadmap and prioritized backlog',
      'Business plan and go-to-market plan',
      'Positioning and launch plan',
      'Hands-on product management support',
    ],
    cta: { label: 'Plan Your Product', type: 'Product strategy & GTM' },
  },
  {
    id: 'transformation',
    pillar: 'transform',
    icon: 'Workflow',
    title: 'Digital Transformation',
    summary:
      'Modernize systems and digitize processes in stages, with clear architecture and minimal disruption to day-to-day operations.',
    items: [
      'Legacy modernization',
      'Business process digitization',
      'System integrations',
      'Data and analytics solutions',
    ],
    problems: [
      'Legacy systems that are costly to maintain and hard to extend',
      'Paper-based or fragmented processes',
      'Data spread across tools with no reliable single view',
    ],
    deliverables: [
      'Current-state assessment and target architecture',
      'Phased modernization roadmap',
      'Migrated or rebuilt systems and integrations',
      'Dashboards and reporting on trusted data',
    ],
    cta: { label: 'Talk to Our Team', type: 'Enterprise technology' },
  },
  {
    id: 'government',
    pillar: 'transform',
    icon: 'Landmark',
    title: 'Government & Institutional Technology',
    summary:
      'Technology delivery for departments, institutions and prime contractors — structured, documented and aligned with formal procurement processes.',
    items: [
      'Government software projects',
      'Digital platforms',
      'Institutional portals',
      'IT implementation projects',
      'Tender-based technology delivery',
    ],
    problems: [
      'Public-facing services that need modern, accessible digital channels',
      'Large IT scopes that need a dependable implementation partner',
      'Requirements defined in an RFP that need a clear technical response',
    ],
    deliverables: [
      'Technical proposal and solution response for RFPs / RFQs',
      'Platform or portal delivered against the agreed specification',
      'Project documentation, reporting and handover',
      'Post-deployment support arrangements',
    ],
    cta: { label: 'Discuss a Government Project', type: 'Government tender / RFP' },
  },
]
