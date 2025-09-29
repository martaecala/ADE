import React from 'react';

interface HeaderProps {
  projectName?: string;
}

const Header: React.FC<HeaderProps> = ({ projectName }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            Análisis PESTEL
          </h1>
          {projectName ? (
            <p className="mt-2 text-md sm:text-lg text-indigo-600 font-semibold truncate">
              {projectName}
            </p>
          ) : (
            <p className="mt-2 text-md sm:text-lg text-slate-600">
              Desarrolla un análisis completo para tu proyecto con ideas impulsadas por IA.
            </p>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
