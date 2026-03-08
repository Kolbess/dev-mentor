import { useState } from 'react';
import { technologies } from '../constants/tech';
import { useNavigate } from 'react-router';
import { FaSpinner } from 'react-icons/fa';

export default function TechDashboard() {
  const [selectedTech, setSelectedTech] = useState<Technology | null>(null);
  const [isLoading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleRedirect = () => {
    if (!selectedTech) return;
    setLoading(true);
    navigate('/chat', { state: { id: selectedTech.id, name: selectedTech.title } });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl text-gray-800 tracking-wide">Witaj w DevMentor</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Wybierz technologię, od której zaczniemy dzisiejszą sesję.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {technologies.map((tech) => (
            <TechCard
              key={tech.id}
              technology={tech}
              isSelected={selectedTech?.id === tech.id}
              onSelect={() => setSelectedTech(tech)}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleRedirect}
            disabled={!selectedTech}
            className={`
              px-12 py-4 rounded-full text-lg
              transition-all duration-300
           ${
             selectedTech && !isLoading
               ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer'
               : isLoading
                 ? 'bg-blue-400 text-white cursor-wait'
                 : 'bg-gray-200 text-gray-400 cursor-not-allowed'
           }   `}
          >
            {isLoading ? 'Przygotowuję...' : 'Rozpocznij'}
          </button>
        </div>
      </div>
    </div>
  );
}

function TechCard({
  technology,
  isSelected,
  onSelect
}: {
  technology: Technology;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`
        bg-white rounded-2xl p-8 
        shadow-sm hover:shadow-md 
        transition-all duration-300 
        flex flex-col items-center text-center
        space-y-4
        border-2
        ${isSelected ? 'border-blue-400 scale-[1.02]' : 'border-transparent hover:border-blue-200'}
      `}
    >
      <div className="flex items-center justify-center">{technology.icon}</div>
      <h3 className="text-2xl text-gray-800">{technology.title}</h3>
      <p className="text-gray-500 leading-relaxed">{technology.description}</p>
    </button>
  );
}
