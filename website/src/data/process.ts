export const PROCESS = [
  { n: '01', title: 'Discover', output: 'Requirements & goals brief', icon: 'Search', text: 'Understand the business challenge, objectives and requirements.' },
  { n: '02', title: 'Strategize', output: 'Architecture & delivery plan', icon: 'Compass', text: 'Define the solution architecture, technology stack and implementation plan.' },
  { n: '03', title: 'Design', output: 'User flows & system designs', icon: 'PenTool', text: 'Create user experiences, workflows and system designs.' },
  { n: '04', title: 'Build', output: 'Tested, integrated software', icon: 'Hammer', text: 'Develop, integrate and test the solution.' },
  { n: '05', title: 'Deploy', output: 'A live product or platform', icon: 'Rocket', text: 'Launch the product or platform.' },
  { n: '06', title: 'Support & Scale', output: 'Ongoing care & new releases', icon: 'TrendingUp', text: 'Maintain, optimize and expand the solution.' },
] as const

export const AUDIENCES = [
  { icon: 'Lightbulb', who: 'Startup founders', need: 'An MVP or SaaS product, built quickly on a foundation that can scale.', cta: 'Build Your MVP', type: 'SaaS / Product development' },
  { icon: 'Building', who: 'Growing businesses', need: 'Custom software, websites and apps that fit how the business actually runs.', cta: 'Discuss Your Project', type: 'Custom software' },
  { icon: 'Network', who: 'Enterprises', need: 'AI integration and digital transformation across complex systems.', cta: 'Request a Consultation', type: 'Enterprise technology' },
  { icon: 'Landmark', who: 'Government & institutions', need: 'Digital platforms and IT implementation through formal procurement.', cta: 'Discuss a Government Tender', type: 'Government tender / RFP' },
  { icon: 'Handshake', who: 'Prime contractors', need: 'A technology implementation partner for the technical scope of larger projects.', cta: 'Partner With Us', type: 'Government tender / RFP' },
] as const

export const PROJECT_TYPES = [
  'AI solution',
  'Custom software',
  'Website development',
  'Mobile application',
  'SaaS / Product development',
  'Product strategy & GTM',
  'Enterprise technology',
  'Government tender / RFP',
  'Technology consulting',
  'Other',
] as const
