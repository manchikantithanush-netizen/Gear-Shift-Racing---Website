export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  funFact: string;
  image?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TechSpec {
  label: string;
  value: string;
  detail: string;
}