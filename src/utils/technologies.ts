export const TECHNOLOGY_GROUPS: Record<string, string[]> = {
  Cloud: ['AWS', 'Azure', 'Google Cloud'],
  CRM: ['HubSpot', 'Pipedrive', 'Salesforce'],
  'Data Analysis': ['Excel', 'Python'],
};

export const TECHNOLOGY_GROUP_COLORS: Record<string, string> = {
  Cloud: '#1f6feb',
  CRM: '#7c3aed',
  'Data Analysis': '#166534',
  Other: '#475569'
};

export const TECHNOLOGY_TO_GROUP: Record<string, string> = Object.fromEntries(
  Object.entries(TECHNOLOGY_GROUPS).flatMap(([group, technologies]) =>
    technologies.map((technology) => [technology, group])
  )
);

export function getTechnologyGroup(technology: string): string {
  return TECHNOLOGY_TO_GROUP[technology] || 'Other';
}

export function getTechnologyColor(technology: string): string {
  return TECHNOLOGY_GROUP_COLORS[getTechnologyGroup(technology)];
}

export function flattenTechnologies(technologies: Partial<Record<string, string[]>> = {}): string[] {
  return Object.values(technologies).flatMap((list) => list ?? []);
}
