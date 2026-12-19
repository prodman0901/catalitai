export interface Industry {
  id: string
  icon: string
  title: string
  summary: string
  useCases: string[]
}

export const INDUSTRIES: Industry[] = [
  { id: 'government', icon: 'Landmark', title: 'Government & Public Sector', summary: 'Citizen-facing portals and internal systems for departments and institutions.', useCases: ['Service and information portals', 'Workflow & case management', 'Records digitization'] },
  { id: 'banking', icon: 'Banknote', title: 'Banking & Financial Services', summary: 'Secure, auditable software for regulated financial environments.', useCases: ['Customer onboarding flows', 'Document intelligence', 'Internal operations tools'] },
  { id: 'healthcare', icon: 'HeartPulse', title: 'Healthcare', summary: 'Digital experiences and operational tooling for care providers.', useCases: ['Appointment & patient portals', 'Operational dashboards', 'Clinical admin automation'] },
  { id: 'education', icon: 'GraduationCap', title: 'Education', summary: 'Platforms for institutions, learners and administrators.', useCases: ['Learning & admissions portals', 'Student-service assistants', 'Administrative workflows'] },
  { id: 'retail', icon: 'ShoppingBag', title: 'Retail & E-commerce', summary: 'Storefronts, catalogues and back-office systems that scale.', useCases: ['E-commerce platforms', 'Inventory & order tools', 'Customer support automation'] },
  { id: 'manufacturing', icon: 'Factory', title: 'Manufacturing', summary: 'Connecting operations, data and decisions on the shop floor and beyond.', useCases: ['Production tracking tools', 'Quality & maintenance workflows', 'Supplier portals'] },
  { id: 'logistics', icon: 'Truck', title: 'Logistics & Supply Chain', summary: 'Visibility and automation across movement of goods and information.', useCases: ['Shipment tracking interfaces', 'Partner integrations', 'Planning and reporting'] },
  { id: 'real-estate', icon: 'Building2', title: 'Real Estate', summary: 'Listing, lead and property-management platforms.', useCases: ['Property platforms', 'Lead management', 'Document workflows'] },
  { id: 'startups', icon: 'Lightbulb', title: 'Technology Startups', summary: 'A build partner for founders moving from idea to launch.', useCases: ['MVP development', 'SaaS foundations', 'AI-enabled product features'] },
  { id: 'professional', icon: 'Briefcase', title: 'Professional Services', summary: 'Tools that free expert teams from repetitive work.', useCases: ['Client portals', 'Knowledge search', 'Proposal & document automation'] },
]
