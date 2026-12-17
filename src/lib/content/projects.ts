import type { ProjectEntry } from './types';

const COVER_TONES = 6;

export function getProjectSlug(project: ProjectEntry): string {
  return project.id.split('/').filter(Boolean).at(-1) ?? project.id;
}

export function getCoverTone(slug: string): number {
  let hash = 0;
  for (const character of slug) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return (hash % COVER_TONES) + 1;
}

export function getProjectTone(project: ProjectEntry): number {
  return getCoverTone(getProjectSlug(project));
}

export function getNextProject(projects: ProjectEntry[], current: ProjectEntry): ProjectEntry | undefined {
  if (projects.length < 2) return undefined;
  const index = projects.findIndex((project) => project.id === current.id);
  return projects[(index + 1) % projects.length];
}
