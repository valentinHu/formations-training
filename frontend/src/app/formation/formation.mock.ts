import { Formation } from './formation.model';

export const FORMATIONS_MOCK: Formation[] = [
  {
    id: '1',
    title: 'Angular pour débutants',
    location: 'Paris',
    date: new Date('2027-02-10'),
    tags: ['Angular', 'frontend'],
  },
  {
    id: '2',
    title: 'Spring Boot : créer une API REST',
    location: 'Louvain-la-Neuve',
    date: new Date('2027-03-04'),
    tags: ['Java', 'Backend'],
  },
  {
    id: '3',
    title: 'Git en équipe',
    location: 'Namur',
    date: new Date('2026-10-05'),
    tags: ['Outils'],
  },
  {
    id: '4',
    title: 'Angular avancé : les signals',
    location: 'Bruxelles',
    date: new Date('2027-04-22'),
    tags: ['Angular', 'Frontend'],
  },
  {
    id: '5',
    title: 'SQL et bases de données',
    location: 'Liège',
    date: new Date('2027-01-18'),
    tags: ['SQL', 'Backend'],
  },
];
