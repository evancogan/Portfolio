// All editable portfolio content lives here.

export const profile = {
  name: 'Evan J. Cogan',
  role: 'Front-End Developer',
  location: 'Syracuse, NY',
  email: 'evan.james.programming@gmail.com',
  github: 'https://github.com/evancogan',
};

export interface Project {
  name: string;
  description: string;
  tech: string[];
  repo: string;
}

const gh = (name: string) => `${profile.github}/${name}`;

export const projects: Project[] = [
  {
    name: 'Loop',
    description: 'A self-additive local AI loop — a model running on your own machine that iterates on and extends its own work.',
    tech: ['Python', 'Local LLM'],
    repo: gh('Loop'),
  },
  {
    name: 'RSA Factoring Lab',
    description: 'An experimental lab for factoring RSA moduli, using GPU parallelism to explore how key size affects the cost of an attack.',
    tech: ['CUDA', 'Cryptography'],
    repo: gh('rsa-factoring-lab'),
  },
  {
    name: 'RDR2 Mod Menu',
    description: 'Red Dead Redemption 2 mods with an in-game mod menu, built on ScriptHookRDR2 .NET V2.',
    tech: ['C#', '.NET', 'Game Modding'],
    repo: gh('RDR2-Mod-Menu'),
  },
  {
    name: 'WeatherApp',
    description: 'A Flask weather app that brings you back to the ’90s — live forecasts wrapped in retro styling.',
    tech: ['Flask', 'JavaScript'],
    repo: gh('WeatherApp'),
  },
  {
    name: 'Game of Life',
    description: "An interactive version of John Horton Conway's Game of Life — draw cells and watch patterns evolve.",
    tech: ['Python'],
    repo: gh('GameOfLife'),
  },
  {
    name: 'Roulette',
    description: 'The two-player game that everyone knows, where only one person wins.',
    tech: ['JavaScript'],
    repo: gh('Roulette'),
  },
];

export const skills = ['JavaScript', 'TypeScript', 'React', 'GSAP', 'Python', 'Flask', 'Java', 'C#', 'CUDA'];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

// Add certifications here — the section (and its nav link) appears automatically.
export const certifications: Certification[] = [];
