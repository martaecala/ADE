import React from 'react';

interface ProjectInputProps {
  projectDescription: string;
  setProjectDescription: (description: string) => void;
}

const ProjectInput: React.FC<ProjectInputProps> = ({ projectDescription, setProjectDescription }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
      <label htmlFor="project-description" className="block text-xl font-semibold text-slate-700 mb-3">
        1. Describe tu Proyecto
      </label>
      <p className="text-slate-500 mb-4">
        Proporciona una descripción clara y concisa de tu proyecto o idea de negocio. Este contexto es crucial para que la IA genere factores PESTEL relevantes.
      </p>
      <textarea
        id="project-description"
        value={projectDescription}
        onChange={(e) => setProjectDescription(e.target.value)}
        placeholder="Ej: Una nueva app de transporte compartido centrada en vehículos eléctricos en zonas urbanas..."
        className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 ease-in-out resize-none"
      />
    </div>
  );
};

export default ProjectInput;