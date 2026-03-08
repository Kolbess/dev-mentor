import { useLocation, Navigate } from 'react-router';

export default function ChatPage() {
  const location = useLocation();

  const selectedTech = location.state;
  if (!selectedTech) {
    return <Navigate to={'/'} replace />;
  }

  return <div>Wybrana technologia: {selectedTech.name}</div>;
}
