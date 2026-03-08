import { FaPython, FaReact, FaJava } from 'react-icons/fa';

export const technologies: Technology[] = [
  {
    id: 'react',
    title: 'React',
    description: 'Budowanie nowoczesnych i interaktywnych interfejsów użytkownika.',
    icon: <FaReact className="w-12 h-12 text-cyan-400" />
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Wszechstronność w data science i AI.',
    icon: <FaPython className="w-12 h-12 text-blue-600" />
  },
  {
    id: 'java',
    title: 'Java',
    description: 'Tworzenie skalowalnych systemów backendowych i korporacyjnych.',
    icon: <FaJava className="w-12 h-12 text-red-700" />
  }
];
