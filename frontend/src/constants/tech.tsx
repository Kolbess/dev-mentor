import { Coffee, Scale, Database } from 'lucide-react';

export const technologies: Technology[] = [
  {
    id: 'java',
    title: 'Java',
    description: 'Solidne podstawy algorytmów i OOP.',
    icon: <Coffee className="w-12 h-12 text-blue-400" />
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Wszechstronność w data science i AI.',
    icon: <Scale className="w-12 h-12 text-green-400" />
  },
  {
    id: 'sql',
    title: 'SQL',
    description: 'Zarządzanie i manipulacja bazami danych.',
    icon: <Database className="w-12 h-12 text-sky-400" />
  }
];
