import React, { useState } from "react";
import { ArrowLeft, BookOpen, Layers, CheckCircle, Flame } from "lucide-react";
import { Subject } from "../types";
import { SubjectIcon } from "./SubjectIcon";

interface SubjectSelectionProps {
  yearNum: number;
  subjects: Subject[];
  onSelectSubject: (subject: Subject) => void;
  onBack: () => void;
  completedTopicIds: string[];
}

export const SubjectSelection: React.FC<SubjectSelectionProps> = ({
  yearNum,
  subjects,
  onSelectSubject,
  onBack,
  completedTopicIds,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  // Filter Categories
  const categories = ["Todos", "Exatas", "Biológicas", "Humanas", "Linguagens"];

  // Calculate subject progress helper
  const getSubjectProgress = (subject: Subject) => {
    if (subject.topics.length === 0) return 0;
    const completedCount = subject.topics.filter(t => completedTopicIds.includes(t.id)).length;
    return Math.round((completedCount / subject.topics.length) * 100);
  };

  // Calculate overall Year Completion
  const totalTopics = subjects.reduce((acc, sub) => acc + sub.topics.length, 0);
  const completedTopicsInYear = subjects.reduce((acc, sub) => {
    return acc + sub.topics.filter(t => completedTopicIds.includes(t.id)).length;
  }, 0);
  const overallProgress = totalTopics > 0 ? Math.round((completedTopicsInYear / totalTopics) * 100) : 0;

  // Filtered list
  const filteredSubjects = selectedCategory === "Todos"
    ? subjects
    : subjects.filter(s => s.category === selectedCategory);

  return (
    <div id="subject-selection-view" className="mx-auto max-w-7xl px-6 py-10 flex flex-col gap-10">
      
      {/* Back button and title */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button 
            id="back-to-home-btn"
            onClick={onBack}
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-white hover:border-white/15 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <div>
            <h2 className="font-sans text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Matérias do {yearNum}º Ano
            </h2>
            <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-0.5">Grade Curricular de Informática e Apoio Geral</p>
          </div>
        </div>

        {/* Global year milestone badge */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-orange-400/10 to-amber-500/15 text-orange-400 border border-orange-500/25">
            <Flame className="h-5 w-5 fill-orange-500/10" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-gray-400">Progresso Geral</span>
              <span className="font-mono text-xs font-bold text-orange-400">{overallProgress}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-32 rounded-full bg-white/5 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-500" 
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Categories Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-cat-${cat.toLowerCase()}`}
            onClick={() => setSelectedCategory(cat)}
            className={`cursor-pointer rounded-xl px-4 py-2 font-mono text-xs font-semibold tracking-wide transition duration-200 border ${
              selectedCategory === cat
                ? "bg-emerald-400/10 border-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/5"
                : "bg-white/[0.015] border-transparent text-gray-400 hover:text-white hover:bg-white/[0.03]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of subjects */}
      {filteredSubjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 rounded-2xl border border-dashed border-white/5 bg-white/[0.01]">
          <BookOpen className="h-12 w-12 text-gray-700 mb-3" />
          <p className="text-sm text-gray-400 font-medium">Nenhuma disciplina avaliada nesta categoria.</p>
          <button 
            onClick={() => setSelectedCategory("Todos")}
            className="mt-3 text-xs text-emerald-400 font-mono font-semibold underline cursor-pointer"
          >
            Exibir tudo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSubjects.map((subject) => {
            const progress = getSubjectProgress(subject);
            return (
              <div
                key={subject.id}
                id={`subject-card-${subject.id}`}
                onClick={() => onSelectSubject(subject)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition duration-300 hover:border-white/10 hover:bg-white/[0.04] cursor-pointer"
              >
                {/* Visual colored pill background effect */}
                <div className={`absolute -right-16 -top-16 -z-10 h-32 w-32 rounded-full bg-gradient-to-tr ${subject.color} opacity-[0.03] blur-2xl group-hover:opacity-[0.08] transition duration-300`} />

                <div className="flex flex-col gap-4">
                  {/* Category marker & Topic count */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-semibold text-gray-500 bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-full">
                      {subject.category}
                    </span>
                    <span className="font-mono text-xs text-gray-400">
                      {subject.topics.length} {subject.topics.length === 1 ? "tópico" : "tópicos"}
                    </span>
                  </div>

                  {/* Subject icon and Title */}
                  <div className="flex items-center gap-3 mt-1">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr ${subject.color} text-white shadow-md`}>
                      <SubjectIcon name={subject.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {subject.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5 truncate max-w-[170px]">
                        {subject.topics[0]?.title || "Conteúdos Gerais"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress bar info */}
                <div className="mt-8 pt-4 border-t border-white/5 flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-gray-500">Concluído</span>
                    <span className={`font-semibold ${progress === 100 ? "text-emerald-400" : "text-gray-400"}`}>
                      {progress === 100 ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3 inline text-emerald-400 fill-emerald-500/10" /> 100%
                        </span>
                      ) : (
                        `${progress}%`
                      )}
                    </span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${subject.color} transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
