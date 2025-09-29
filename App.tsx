import React, { useState } from 'react';
import { PestelCategory, PestelItem, CoverData } from './types';
import Header from './components/Header';
import ProjectInput from './components/ProjectInput';
import PestelCard from './components/PestelCard';
import CoverPage from './components/CoverPage';
import UserGuide from './components/UserGuide';

declare var XLSX: any;

const pestelConfig = [
  {
    category: PestelCategory.Political,
    title: 'Políticos',
    description: 'Política gubernamental, estabilidad política, corrupción, comercio exterior y política fiscal.',
    colorClasses: {
      bg: 'bg-blue-100',
      border: 'border-blue-300',
      text: 'text-blue-800',
      button: 'bg-blue-500',
      buttonHover: 'hover:bg-blue-600'
    }
  },
  {
    category: PestelCategory.Economic,
    title: 'Económicos',
    description: 'Crecimiento económico, tipos de cambio, inflación, tipos de interés e ingresos disponibles.',
    colorClasses: {
      bg: 'bg-green-100',
      border: 'border-green-300',
      text: 'text-green-800',
      button: 'bg-green-500',
      buttonHover: 'hover:bg-green-600'
    }
  },
  {
    category: PestelCategory.Social,
    title: 'Sociales',
    description: 'Crecimiento de la población, distribución por edades, actitudes profesionales, seguridad y tendencias culturales.',
    colorClasses: {
      bg: 'bg-yellow-100',
      border: 'border-yellow-300',
      text: 'text-yellow-800',
      button: 'bg-yellow-500',
      buttonHover: 'hover:bg-yellow-600'
    }
  },
  {
    category: PestelCategory.Technological,
    title: 'Tecnológicos',
    description: 'Automatización, actividad de I+D, conciencia tecnológica y ritmo del cambio.',
    colorClasses: {
      bg: 'bg-indigo-100',
      border: 'border-indigo-300',
      text: 'text-indigo-800',
      button: 'bg-indigo-500',
      buttonHover: 'hover:bg-indigo-600'
    }
  },
  {
    category: PestelCategory.Environmental,
    title: 'Ambientales',
    description: 'Clima, políticas medioambientales, cambio climático y contaminación.',
    colorClasses: {
      bg: 'bg-teal-100',
      border: 'border-teal-300',
      text: 'text-teal-800',
      button: 'bg-teal-500',
      buttonHover: 'hover:bg-teal-600'
    }
  },
  {
    category: PestelCategory.Legal,
    title: 'Legales',
    description: 'Leyes de discriminación, leyes del consumidor, leyes antimonopolio, leyes laborales y derechos de autor.',
    colorClasses: {
      bg: 'bg-slate-100',
      border: 'border-slate-300',
      text: 'text-slate-800',
      button: 'bg-slate-500',
      buttonHover: 'hover:bg-slate-600'
    }
  }
];

const initialItemsState: Record<PestelCategory, PestelItem[]> = {
  [PestelCategory.Political]: [],
  [PestelCategory.Economic]: [],
  [PestelCategory.Social]: [],
  [PestelCategory.Technological]: [],
  [PestelCategory.Environmental]: [],
  [PestelCategory.Legal]: [],
};


const App: React.FC = () => {
  const [coverData, setCoverData] = useState<CoverData | null>(null);
  const [projectDescription, setProjectDescription] = useState<string>('');
  const [allItems, setAllItems] = useState<Record<PestelCategory, PestelItem[]>>(initialItemsState);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleStartAnalysis = (data: CoverData) => {
    setCoverData(data);
  };
  
  const handleAddItems = (category: PestelCategory, itemsToAdd: PestelItem[]) => {
    setAllItems(prevItems => ({
      ...prevItems,
      [category]: [...prevItems[category], ...itemsToAdd]
    }));
  };
  
  const handleDeleteItem = (category: PestelCategory, itemId: string) => {
    setAllItems(prevItems => ({
      ...prevItems,
      [category]: prevItems[category].filter(item => item.id !== itemId)
    }));
  };

  const handleDownloadReport = () => {
    if (!coverData || typeof XLSX === 'undefined') return;

    if (window.confirm("¿Estás seguro de que quieres descargar el reporte PESTEL en formato Excel?")) {
        const wb = XLSX.utils.book_new();

        // Sheet 1: Portada
        const coverWsData = [
            ["Nombre del Proyecto", coverData.projectName],
            ["Nombre del Grupo", coverData.groupName],
            [],
            ["Miembros del Grupo"],
            ...coverData.members.split('\n').map(m => [m.trim()]).filter(row => row[0])
        ];
        const coverWs = XLSX.utils.aoa_to_sheet(coverWsData);
        coverWs['!cols'] = [{ wch: 25 }, { wch: 50 }];
        XLSX.utils.book_append_sheet(wb, coverWs, "Portada");

        // Sheet 2: Análisis
        const analysisWsData: (string | undefined)[][] = [
            ["Descripción del Proyecto"],
            [projectDescription || 'No se proporcionó una descripción.'],
            [],
            pestelConfig.map(c => c.title)
        ];

        const maxRows = Math.max(...pestelConfig.map(c => allItems[c.category].length));

        for (let i = 0; i < maxRows; i++) {
            const row: (string | undefined)[] = [];
            pestelConfig.forEach(config => {
                row.push(allItems[config.category][i]?.text);
            });
            analysisWsData.push(row);
        }

        const analysisWs = XLSX.utils.aoa_to_sheet(analysisWsData);
        analysisWs['!cols'] = pestelConfig.map(() => ({ wch: 40 }));
        XLSX.utils.book_append_sheet(wb, analysisWs, "Análisis PESTEL");

        const safeProjectName = coverData.projectName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `Analisis_PESTEL_${safeProjectName || 'reporte'}.xlsx`;

        XLSX.writeFile(wb, fileName);
    }
  };
  
  if (!coverData) {
    return <CoverPage onStart={handleStartAnalysis} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header projectName={coverData.projectName} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex justify-end mb-6 -mt-2">
            <button 
                onClick={handleDownloadReport}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-lg transition-colors shadow-md flex items-center gap-2"
                aria-label="Descargar Reporte de Análisis PESTEL"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Descargar Reporte (.xlsx)
            </button>
        </div>
        <div className="mb-8">
          <ProjectInput 
            projectDescription={projectDescription}
            setProjectDescription={setProjectDescription}
          />
        </div>

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
                <h2 className="text-xl font-semibold text-slate-700">
                    2. Construye tu Análisis PESTEL
                </h2>
                <p className="text-slate-500 mt-1">
                    Añade factores manualmente o usa la IA para obtener sugerencias.
                </p>
            </div>
             <button 
                onClick={() => setIsGuideOpen(true)}
                className="flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-600 font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm border border-slate-200"
                aria-label="Abrir guía de usuario"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Cómo usar</span>
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {pestelConfig.map((config) => (
            <PestelCard
              key={config.category}
              {...config}
              projectDescription={projectDescription}
              items={allItems[config.category]}
              onAddItems={handleAddItems}
              onDeleteItem={handleDeleteItem}
            />
          ))}
        </div>
      </main>
      <UserGuide isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};

export default App;