// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Sujeet Kumar',
  title: 'Salesforce Developer',
  headline: 'Salesforce Developer · Agentforce · Marketing Cloud',
  tagline:
    'I build scalable Salesforce solutions with Apex, LWC, Flows and REST/SOAP integrations, and AI-driven automation with Agentforce and Prompt Builder.',
  location: 'Noida, Uttar Pradesh, India',
  email: 'sujeetkumar06043@gmail.com',
  phone: '+91 8804157173',
  phoneLink: 'tel:+918804157173',
  linkedin: 'https://www.linkedin.com/in/sujeetkumar06043',
  github: 'https://github.com/sujeet10',
  trailhead: 'https://www.salesforce.com/trailblazer/sk10m',
  resume: 'Sujeet_Kumar_Resume.pdf',
}

export const stats = [
  { value: '3+', label: 'Years of Salesforce experience' },
  { value: '5x', label: 'Salesforce certified' },
  { value: '10+', label: 'Client projects delivered' },
  { value: 'Star Ranger', label: 'Trailhead rank' },
]

export const about = [
  'I am a Salesforce Developer with 3+ years of experience designing and delivering CRM solutions across Sales Cloud, Service Cloud, Experience Cloud and Marketing Cloud. I work end to end: data model, Apex and triggers, Lightning Web Components, Flows, integrations and deployments.',
  'Recently my focus has been Agentforce: building agents, topics, custom actions and Prompt Builder templates that automate case handling, lead creation and sales follow-ups. I also build REST/SOAP integrations between Salesforce, Marketing Cloud and external systems.',
  'I care about clean, governor-limit-safe code, measurable impact and clear documentation, from the first sandbox build to the production release.',
]

export const quickFacts = [
  { label: 'Current role', value: 'Salesforce Developer, Cloudy Coders' },
  { label: 'Focus', value: 'Apex · LWC · Agentforce · SFMC · Integrations' },
  { label: 'Education', value: 'MCA, IMS Ghaziabad (2022)' },
  { label: 'Location', value: 'Noida, India' },
]

export const experience = [
  {
    role: 'Salesforce Developer',
    company: 'Cloudy Coders Software & Co.',
    period: 'May 2026 – Present',
    points: [
      'Design and build Salesforce solutions with Apex, Triggers, Batch Apex, LWC, SOQL and Flows across Sales Cloud and Service Cloud.',
      'Configure and develop Agentforce agents, topics, actions, Prompt Builder templates and custom actions for AI-driven customer and employee assistance.',
      'Build Experience Cloud portals and REST APIs that integrate Salesforce with external websites and middleware.',
      'Work on Field Service (service appointments, assigned resources, recurring appointments, technician assignment automation).',
      'Manage deployments across Sandbox, UAT and Production with SFDX, Git and Change Sets, including post-deployment testing.',
    ],
  },
  {
    role: 'Salesforce Developer',
    company: 'CloudXperts / SaasWorx',
    period: 'June 2022 – Oct 2025',
    points: [
      'Developed Apex, Triggers, Batch and Schedulable Apex, LWC and Visualforce across Sales Cloud and Service Cloud.',
      'Worked on Salesforce Marketing Cloud: Journey Builder, Email Studio, Automation Studio, Data Extensions; configured the Salesforce–Pardot connector and B2B Marketing Analytics.',
      'Implemented Agentforce, Prompt Builder and Agent Actions on Salesforce Data Cloud for AI-driven service workflows.',
      'Built REST/SOAP integrations between SFDC, SFMC and external systems.',
      'Improved performance by optimising Apex logic, SOQL queries and automation.',
    ],
  },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'IMS Ghaziabad', period: '2019 – 2022' },
  { degree: 'Bachelor of Computer Applications (BCA)', school: 'M D College, Patna', period: '2015 – 2018' },
]

export const certifications = [
  { name: 'Platform Developer I', issuer: 'Salesforce' },
  { name: 'Agentforce Specialist', issuer: 'Salesforce' },
  { name: 'AI Specialist', issuer: 'Salesforce' },
  { name: 'AI Associate', issuer: 'Salesforce' },
  { name: 'Salesforce Associate', issuer: 'Salesforce' },
  { name: 'Big Data Analyst', issuer: 'Certification' },
]

// category: used by the project filter
export const projectFilters = ['All', 'Agentforce', 'Sales & Service Cloud', 'Experience Cloud', 'Marketing Cloud']

export const projects = [
  {
    title: 'Piramal Realty',
    subtitle: 'Real estate CRM · SFDC, SFMC & Agentforce',
    categories: ['Agentforce', 'Sales & Service Cloud', 'Marketing Cloud'],
    description:
      'End-to-end Salesforce implementation for a real estate developer: LWC and Visualforce UI, Agentforce for AI case handling, Marketing Cloud journeys and Data Cloud with Prompt Builder.',
    highlights: ['~25% faster UI load after LWC optimisation', '~30% better performance from SOQL and Apex tuning', 'Document generation with S-Docs and PDF Butler'],
    tech: ['Apex', 'LWC', 'Agentforce', 'SFMC', 'Data Cloud', 'REST/SOAP'],
  },
  {
    title: 'Bajaj Auto Credit Finance',
    subtitle: 'IT HelpDesk on Experience Cloud',
    categories: ['Experience Cloud', 'Agentforce', 'Sales & Service Cloud'],
    description:
      'IT HelpDesk on an Experience Cloud partner portal for an NBFC, integrated with Sales Cloud loan data, with Agentforce automating case creation and support workflows.',
    highlights: ['~30% less ticket handling time', 'Secure OTP login with retry logic and encryption', 'Custom actions, validation rules and email templates'],
    tech: ['Experience Cloud', 'Agentforce', 'LWC', 'Apex', 'Flows'],
  },
  {
    title: 'QRC Valves',
    subtitle: 'Agentforce SDR Agent',
    categories: ['Agentforce', 'Sales & Service Cloud'],
    description:
      'SDR Agent for a global industrial valve distributor that manages Accounts, Contacts and Opportunities, answers FAQs from a PDF knowledge base and runs follow-ups.',
    highlights: ['~20% better follow-up efficiency', 'Region-based quote rules (LATAM ≥ $20K, others ≥ $50K)', 'Two-step nudge emails in business hours'],
    tech: ['Agentforce', 'Prompt Builder', 'Custom Topics', 'Flows', 'Triggers'],
  },
  {
    title: 'Hans Product',
    subtitle: 'Agentforce Service Agent',
    categories: ['Agentforce', 'Sales & Service Cloud'],
    description:
      'Service Agent that handles customer queries and service requests, creates leads from conversations and answers product questions from knowledge articles.',
    highlights: ['Automatic lead creation from chats', 'FAQ answers from knowledge articles'],
    tech: ['Agentforce', 'Custom Actions', 'Flows', 'Apex', 'LWC'],
  },
  {
    title: 'eTaxServices',
    subtitle: 'Agentforce Service Agent',
    categories: ['Agentforce', 'Sales & Service Cloud'],
    description:
      'Service Agent for a tax services firm that answers client tax questions, handles service requests and creates leads from client interactions.',
    highlights: ['Automatic lead creation', 'Knowledge-based FAQ answers'],
    tech: ['Agentforce', 'Custom Actions', 'Flows', 'Apex'],
  },
  {
    title: 'IFP',
    subtitle: 'Employee-facing Agentforce agent',
    categories: ['Agentforce', 'Sales & Service Cloud'],
    description:
      'Internal agent that lets employees create and update Accounts, Contacts, Opportunities, Tasks and Activities through conversation, with custom actions and instructions.',
    highlights: ['CRUD on core sales objects from chat', 'Email notifications for key updates'],
    tech: ['Agentforce', 'Custom Actions', 'Flows', 'Apex'],
  },
  {
    title: 'GVK',
    subtitle: 'Agriculture support programme',
    categories: ['Sales & Service Cloud'],
    description:
      'Salesforce app for an organisation that trains and supports village farmers, with Visualforce pages, LWC components and batch processing.',
    highlights: ['Batch Apex with test coverage', 'Custom data model for field programmes'],
    tech: ['LWC', 'Visualforce', 'Batch Apex', 'Flows'],
  },
  {
    title: 'Adissia',
    subtitle: 'Real estate sales',
    categories: ['Sales & Service Cloud'],
    description:
      'Sales Cloud build for a residential plot developer: Visualforce pages, LWC components, Apex and branded email templates.',
    highlights: ['Custom UI for plot sales', 'Branded email templates'],
    tech: ['Apex', 'LWC', 'Visualforce', 'Email Templates'],
  },
  {
    title: 'Slattery Auctions',
    subtitle: 'Asset advisory & auctions',
    categories: ['Sales & Service Cloud'],
    description:
      'Salesforce solution for an asset valuation and auction company operating across Australia and Asia Pacific, with Visualforce pages and LWC components.',
    highlights: ['LWC and Visualforce UI', 'Apex with test classes'],
    tech: ['Apex', 'LWC', 'Visualforce'],
  },
  {
    title: 'Marketing Cloud automation',
    subtitle: 'SFMC journeys & segmentation',
    categories: ['Marketing Cloud'],
    description:
      'Customer journeys in Journey Builder with Email Studio, segmented campaigns with Data Extensions and Contact Builder, and scheduled automations.',
    highlights: ['Automated engagement journeys', 'Audience segmentation'],
    tech: ['Journey Builder', 'Email Studio', 'Automation Studio', 'Data Extensions'],
  },
]

export const skillGroups = [
  {
    title: 'Salesforce Development',
    skills: ['Apex', 'Triggers', 'Batch & Schedulable Apex', 'Test Classes', 'LWC', 'Visualforce', 'SOQL / SOSL', 'Flows', 'Validation Rules'],
  },
  {
    title: 'Clouds',
    skills: ['Sales Cloud', 'Service Cloud', 'Experience Cloud', 'Marketing Cloud', 'Data Cloud', 'Field Service'],
  },
  {
    title: 'Agentforce & AI',
    skills: ['Agentforce', 'SDR Agent', 'Service Agent', 'Prompt Builder', 'Agent Actions', 'Custom Topics'],
  },
  {
    title: 'Marketing Cloud',
    skills: ['Journey Builder', 'Email Studio', 'Automation Studio', 'Contact Builder', 'Data Extensions', 'Pardot'],
  },
  {
    title: 'Integration & DevOps',
    skills: ['REST / SOAP APIs', 'Postman', 'SFDX', 'Git & GitHub', 'Change Sets', 'Data Loader', 'Workbench', 'VS Code', 'Jira'],
  },
  {
    title: 'Web',
    skills: ['JavaScript (ES6+)', 'React', 'HTML5', 'CSS3 / Tailwind'],
  },
]
