import React from 'react';

interface UserGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserGuide: React.FC<UserGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Cerrar guía"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <svg className="mx-auto h-12 w-12 text-indigo-500 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">Guía para un Análisis PESTEL Exitoso</h2>
          <p className="text-slate-500 mt-2">Saca el máximo provecho a la IA con estos consejos.</p>
        </div>

        <div className="space-y-6 text-slate-700">
          <div>
            <h3 className="text-lg font-semibold text-indigo-700 mb-2">Paso 1: Describe tu Proyecto con Claridad</h3>
            <p className="mb-3">La calidad de las sugerencias de la IA depende directamente de la calidad de tu descripción. Piensa en ella como el "cerebro" que alimenta el análisis.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h4 className="font-bold text-red-700">❌ Descripción Pobre:</h4>
                <p className="text-sm text-red-600 italic mt-1">"Una app de reparto."</p>
              </div>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 className="font-bold text-green-700">✅ Descripción Efectiva:</h4>
                <p className="text-sm text-green-600 italic mt-1">"Una aplicación móvil para el mercado español que conecta a productores de alimentos orgánicos locales con consumidores urbanos, utilizando una flota de bicicletas eléctricas para realizar entregas en menos de 2 horas."</p>
              </div>
            </div>
             <p className="text-sm text-slate-500 mt-3"><strong>Consejo:</strong> Incluye tu industria, público objetivo, ubicación geográfica y tu propuesta de valor única.</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-indigo-700 mb-2">Paso 2: Genera, Interpreta y Refina</h3>
            <p className="mb-3">Usa el botón ✨ <strong>Generar Sugerencias con IA</strong> en cada categoría para obtener ideas. Pero recuerda, la IA es una asistente, no una experta en tu proyecto específico.</p>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li><strong>Son un punto de partida:</strong> Las sugerencias son para inspirarte y asegurar que no olvides ningún ángulo importante.</li>
              <li><strong>Adapta y personaliza:</strong> Edita el texto de las sugerencias para que se ajuste mejor a tu contexto. No todas las ideas serán 100% relevantes.</li>
              <li><strong>Elimina lo irrelevante:</strong> Si una sugerencia no aplica a tu proyecto, ¡elimínala! La calidad es mejor que la cantidad.</li>
              <li><strong>Añade tu conocimiento:</strong> La IA no lo sabe todo. Añade manualmente los factores que conozcas por tu propia experiencia e investigación.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-indigo-700 mb-2">Paso 3: Descarga y Presenta tu Análisis</h3>
            <p className="text-sm">Una vez que estés satisfecho con tu análisis en las seis categorías, utiliza el botón <strong>Descargar Reporte (.xlsx)</strong> para exportar todo tu trabajo a un archivo de Excel, incluyendo la portada y una matriz bien organizada. ¡Listo para presentar!</p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onClose}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg"
          >
            ¡Entendido!
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserGuide;
