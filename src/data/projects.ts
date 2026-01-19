export type Project = {
  id: string;
  title: string;
  category: 'web' | 'app' | 'design' | 'experiment';
  year: number;
  thumbnail: string;
  description: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Minimalist Dashboard',
    category: 'web',
    year: 2024,
    thumbnail: 'https://picsum.photos/seed/dash/600/450',
    description: 'A clean, data-focused dashboard interface with emphasis on typography and whitespace. Built with modern web technologies.',
    link: 'https://example.com/dashboard',
  },
  {
    id: 'project-2',
    title: 'Sound Machine',
    category: 'app',
    year: 2024,
    thumbnail: 'https://picsum.photos/seed/sound/600/450',
    description: 'Mobile application for creating ambient soundscapes. Featuring a minimal interface inspired by hardware synthesizers.',
  },
  {
    id: 'project-3',
    title: 'Brand Identity System',
    category: 'design',
    year: 2023,
    thumbnail: 'https://picsum.photos/seed/brand/600/450',
    description: 'Complete visual identity for a technology startup. Logo, typography, color system, and application guidelines.',
    link: 'https://example.com/brand',
  },
  {
    id: 'project-4',
    title: 'Generative Patterns',
    category: 'experiment',
    year: 2023,
    thumbnail: 'https://picsum.photos/seed/gen/600/450',
    description: 'Exploration of algorithmic pattern generation using simple geometric rules. Interactive web experience.',
  },
  {
    id: 'project-5',
    title: 'E-commerce Platform',
    category: 'web',
    year: 2024,
    thumbnail: 'https://picsum.photos/seed/shop/600/450',
    description: 'Streamlined shopping experience with focus on product photography and frictionless checkout flow.',
    link: 'https://example.com/shop',
  },
  {
    id: 'project-6',
    title: 'Weather Station',
    category: 'app',
    year: 2023,
    thumbnail: 'https://picsum.photos/seed/weather/600/450',
    description: 'Hyperlocal weather application displaying atmospheric data through abstract visualizations.',
  },
];
