import type ProjectLink from './ProjectLink';

interface Project {
  description: string;
  featured: boolean;
  id: string;
  links: ProjectLink[];
  stack: string[];
  summary: string;
  title: string;
  year: string;
}

export default Project;
