import React, { useState } from 'react';
import { PestelCategory, PestelItem } from '../types';
import { generatePestelSuggestions } from '../services/geminiService';
import Loader from './Loader';

interface PestelCardProps {
  category: PestelCategory;
  title: string;
  description: string;
  colorClasses: {
    bg: string;
    border: string;
    text: string;
    button: string;
    buttonHover: string;
  };
  projectDescription: string;
  items: PestelItem[];
  onAddItems: (category: PestelCategory, items: PestelItem[]) => void;
  onDeleteItem: (category: PestelCategory, id: string) => void;
}

const PestelCard: React.FC<PestelCardProps> = ({ 
  category, 
  title, 
  description, 
  colorClasses, 
  projectDescription,
  items,
  onAddItems,
  onDeleteItem
}) => {
  const [newItemText, setNewItemText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onAddItems(category, [{ id: Date.now().toString(), text: newItemText.trim() }]);
      setNewItemText('');
    }
  };

  const handleDeleteItem = (id: string) => {
    onDeleteItem(category, id);
  };

  const handleGenerateSuggestions = async () => {
    if (!projectDescription.trim()) {
        setError('Por favor, describe tu proyecto antes de generar sugerencias.');
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const suggestions = await generatePestelSuggestions(projectDescription, category);
      const newItems: PestelItem[] = suggestions.map(suggestion => ({
        id: `${category}-${Date.now()}-${Math.random()}`,
        text: suggestion,
      }));
      onAddItems(category, newItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className={`flex flex-col bg-white rounded-xl shadow-lg border ${colorClasses.border} overflow-hidden`}>
      <div className={`${colorClasses.bg} p-4 border-b ${colorClasses.border}`}>
        <h3 className={`text-2xl font-bold ${colorClasses.text}`}>{title}</h3>
        <p className={`${colorClasses.text} opacity-80 mt-1`}>{description}</p>
      </div>

      <div className="p-4 flex-grow min-h-[150px]">
        <ul className="space-y-2 mb-4">
          {items.map(item => (
            <li key={item.id} className="flex items-start justify-between bg-slate-50 p-2 rounded-md group">
              <span className="text-slate-700 break-words w-11/12">{item.text}</span>
              <button 
                onClick={() => handleDeleteItem(item.id)}
                className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2"
                aria-label="Eliminar elemento"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </button>
            </li>
          ))}
          {items.length === 0 && (
            <p className="text-slate-400 text-center italic py-4">Aún no se han añadido factores.</p>
          )}
        </ul>
      </div>
      
      {error && <p className="text-red-500 text-sm px-4 pb-2 text-center">{error}</p>}
      
      <div className="p-4 bg-slate-50 border-t">
        <form onSubmit={handleAddItem} className="flex gap-2 mb-3">
          <input 
            type="text"
            value={newItemText}
            onChange={e => setNewItemText(e.target.value)}
            placeholder="Añadir un factor manualmente..."
            className="flex-grow p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500"
          />
          <button type="submit" className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-3 rounded-md transition-colors flex-shrink-0">Añadir</button>
        </form>
        <button 
          onClick={handleGenerateSuggestions}
          disabled={isLoading || !projectDescription.trim()}
          className={`w-full flex items-center justify-center gap-2 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${colorClasses.button} ${colorClasses.buttonHover}`}
        >
          {isLoading ? <><Loader size="h-5 w-5" /> Generando...</> : '✨ Generar Sugerencias con IA'}
        </button>
      </div>
    </div>
  );
};

export default PestelCard;
