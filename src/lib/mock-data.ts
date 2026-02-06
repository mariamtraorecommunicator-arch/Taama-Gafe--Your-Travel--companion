export interface DesignSpark {
  id: number;
  title: string;
  description: string;
  category: string;
  imageId: string;
}

export const designSparks: DesignSpark[] = [
  {
    id: 1,
    title: 'Geometric Abstractions',
    description: 'A series of posters exploring the relationship between shape and color.',
    category: 'Graphic Design',
    imageId: 'spark1',
  },
  {
    id: 2,
    title: 'Scandinavian Living',
    description: 'Interior design concept focusing on minimalism, functionality, and light.',
    category: 'Interior Design',
    imageId: 'spark2',
  },
  {
    id: 3,
    title: 'Urban Canvas',
    description: 'A collection of street photography capturing the vibrant life of the city.',
    category: 'Photography',
    imageId: 'spark3',
  },
  {
    id: 4,
    title: 'Project Chronos',
    description: 'Concept for a futuristic smartwatch with a holographic display.',
    category: 'Product Design',
    imageId: 'spark4',
  },
  {
    id: 5,
    title: 'Verdant Branding',
    description: 'Branding identity for an eco-friendly cosmetics company, inspired by nature.',
    category: 'Branding',
    imageId: 'spark5',
  },
  {
    id: 6,
    title: 'Serif & Sans',
    description: 'An exploration of elegant typography pairings for editorial design.',
    category: 'Typography',
    imageId: 'spark6',
  },
];
