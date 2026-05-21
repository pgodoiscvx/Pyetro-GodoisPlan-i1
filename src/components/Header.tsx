import React from "react";
import { GraduationCap, ChevronRight, Home as HomeIcon } from "lucide-react";

interface HeaderProps {
  currentYear: number | null;
  currentSubjectName: string | null;
  currentTopicName: string | null;
  onNavigateHome: () => void;
  onNavigateBackToSubjects: () => void;
  onNavigateBackToTopics: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentYear,
  currentSubjectName,
  currentTopicName,
  onNavigateHome,
  onNavigateBackToSubjects,
  onNavigateBackToTopics,
}) => {
  return (
    <header 
      id="main-app-header" 
      className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0d0e12]/80 backdrop-blur-md px-6 py-4"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Left Section: Branding & Navigation Breadcrumbs */}
        <div className="flex items-center gap-4">
          <div 
            onClick={onNavigateHome}
            className="flex cursor-pointer items-center gap-2.5 transition duration-200 hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-500 text-[#0d0e12] shadow-lg shadow-emerald-500/10">
              <GraduationCap className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg tracking-tight text-white">Gotwo Estudos</h1>
              <p className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">IFFar SAN</p>
            </div>
          </div>

          {/* Breadcrumbs */}
          {(currentYear !== null) && (
            <div className="hidden items-center gap-2 font-mono text-xs text-gray-500 md:flex">
              <ChevronRight className="h-4 w-4 text-gray-700" />
              <button 
                onClick={onNavigateHome}
                className="flex items-center gap-1 hover:text-white transition"
              >
                <HomeIcon className="h-3 w-3" /> Home
              </button>
              
              <ChevronRight className="h-4 w-4 text-gray-700" />
              <button 
                onClick={onNavigateBackToSubjects}
                className="hover:text-white transition font-medium text-gray-400"
              >
                {currentYear}º Ano
              </button>

              {currentSubjectName && (
                <>
                  <ChevronRight className="h-4 w-4 text-gray-700" />
                  <button 
                    onClick={onNavigateBackToTopics}
                    className="hover:text-white transition font-medium text-gray-400 truncate max-w-[120px]"
                  >
                    {currentSubjectName}
                  </button>
                </>
              )}

              {currentTopicName && (
                <>
                  <ChevronRight className="h-4 w-4 text-gray-700" />
                  <span className="text-emerald-400 font-semibold truncate max-w-[150px]">
                    {currentTopicName}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Section: Campus Badge & Student Avatar */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] font-medium text-gray-400 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Espaço do Estudante
          </div>
          <div className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 font-mono font-bold text-xs flex items-center justify-center text-white cursor-pointer hover:bg-white/10 transition">
            EM
          </div>
        </div>
      </div>
    </header>
  );
};
