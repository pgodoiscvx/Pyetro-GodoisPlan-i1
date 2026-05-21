import React, { useState } from "react";
import { ArrowLeft, CheckCircle, Circle, Play, HelpCircle, FolderOpen, Calendar, Clock, BookOpen } from "lucide-react";
import { Subject, Topic } from "../types";
import { SubjectIcon } from "./SubjectIcon";

interface SubjectTopicsProps {
  subject: Subject;
  onSelectTopic: (topic: Topic) => void;
  onBack: () => void;
  completedTopicIds: string[];
  onToggleCompleteTopic: (topicId: string, e: React.MouseEvent) => void;
}

export const SubjectTopics: React.FC<SubjectTopicsProps> = ({
  subject,
  onSelectTopic,
  onBack,
  completedTopicIds,
  onToggleCompleteTopic,
}) => {
  const [filter, setFilter] = useState<"todos" | "pendentes" | "concluidos">("todos");

  // Filter topics
  const filteredTopics = subject.topics.filter(t => {
    const isCompleted = completedTopicIds.includes(t.id);
    if (filter === "pendentes") return !isCompleted;
    if (filter === "concluidos") return isCompleted;
    return true;
  });

  return (
    <div id="subject-topics-view" className="mx-auto max-w-5xl px-6 py-10 flex flex-col gap-8">
      
      {/* Header breadcrumb & info */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-white/5 pb-8">
        <div className="flex items-center gap-4">
          <button 
            id="back-to-subjects-btn"
            onClick={onBack}
            className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-white hover:border-white/15 transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-semibold text-emerald-400 uppercase tracking-widest">Ensino Médio</span>
              <span className="text-gray-700 font-mono text-xs">•</span>
              <span className="font-mono text-xs text-gray-400">{subject.category}</span>
            </div>
            <h2 className="font-sans text-2xl font-black text-white mt-1 flex items-center gap-2 sm:text-3.5xl">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr ${subject.color} text-white`}>
                <SubjectIcon name={subject.icon} className="h-4 w-4" />
              </div>
              {subject.name}
            </h2>
          </div>
        </div>

        {/* Filters bar */}
        <div className="flex items-center gap-1.5 rounded-xl bg-white/[0.01] border border-white/5 p-1 font-mono text-xs">
          <button
            onClick={() => setFilter("todos")}
            className={`cursor-pointer px-3.5 py-1.5 rounded-lg font-medium transition ${
              filter === "todos" ? "bg-white/5 text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilter("pendentes")}
            className={`cursor-pointer px-3.5 py-1.5 rounded-lg font-medium transition ${
              filter === "pendentes" ? "bg-white/5 text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Pendentes
          </button>
          <button
            onClick={() => setFilter("concluidos")}
            className={`cursor-pointer px-3.5 py-1.5 rounded-lg font-medium transition ${
              filter === "concluidos" ? "bg-white/5 text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            Concluídos
          </button>
        </div>
      </div>

      {/* Syllabus folder breakdown list */}
      <div className="flex flex-col gap-6">
        
        {/* Module Header Container */}
        <div className="flex items-center gap-2.5 text-gray-400 font-mono text-xs font-semibold uppercase tracking-wider pb-1">
          <FolderOpen className="h-4 w-4 text-emerald-400" />
          <span>Mapeamento de Competências / Tópicos de Aula</span>
        </div>

        {filteredTopics.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-dashed border-white/5 bg-white/[0.005]">
            <BookOpen className="h-10 w-10 text-gray-700 mx-auto mb-3" />
            <p className="text-sm text-gray-400">Nenhum tópico encontrado com o filtro selecionado.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredTopics.map((topic, idx) => {
              const isCompleted = completedTopicIds.includes(topic.id);
              const humanIndex = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={topic.id}
                  id={`topic-item-${topic.id}`}
                  onClick={() => onSelectTopic(topic)}
                  className="group relative flex flex-col justify-between gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-5 transition duration-300 hover:border-white/10 hover:bg-white/[0.035] sm:flex-row sm:items-center cursor-pointer"
                >
                  {/* Left part: Checklist checkbox + Title details */}
                  <div className="flex items-start gap-4">
                    {/* Toggle Switch checklist icon */}
                    <button
                      id={`topic-complete-btn-${topic.id}`}
                      onClick={(e) => onToggleCompleteTopic(topic.id, e)}
                      className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-gray-500 transition hover:bg-white/5 hover:text-emerald-400 cursor-pointer"
                      title={isCompleted ? "Marcar como pendente" : "Marcar como concluído"}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-5.5 w-5.5 text-emerald-400 fill-emerald-500/10 stroke-[2.2]" />
                      ) : (
                        <Circle className="h-5.5 w-5.5 text-gray-600 hover:text-emerald-400 stroke-[2.2]" />
                      )}
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-gray-500 tracking-wide">
                          Conteúdo {humanIndex}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-gray-700" />
                        <span className="flex items-center gap-1 font-mono text-[11px] text-gray-405 text-gray-400">
                          <Clock className="h-3 w-3 inline text-emerald-400/80" /> {topic.duration}
                        </span>
                        {isCompleted && (
                          <span className="font-mono text-[9px] bg-emerald-950/20 text-emerald-400 border border-emerald-500/15 px-2 py-0.5 rounded-full font-bold">
                            COMPLETO
                          </span>
                        )}
                      </div>

                      <h3 className="font-sans font-bold text-base text-gray-200 mt-1.5 group-hover:text-white transition">
                        {topic.title}
                      </h3>
                      
                      {topic.description && (
                        <p className="text-xs text-gray-400 mt-1 lines-clamp-2 max-w-2xl leading-relaxed">
                          {topic.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right part: Action Trigger */}
                  <div className="flex items-center justify-end gap-3.5 border-t border-white/5 pt-3 sm:border-t-0 sm:pt-0 shrink-0">
                    <span className="font-mono text-xs text-gray-500">
                      {topic.slides.length} slides
                    </span>
                    <button 
                      className="flex h-9 items-center gap-2 rounded-xl bg-white/5 hover:bg-emerald-400 hover:text-[#0d0e12] transition duration-200 px-4 font-mono text-xs font-bold tracking-tight text-white cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Estudar
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Manual content insertion help footnote */}
      <div className="mt-4 rounded-xl border border-white/5 bg-white/[0.01] p-5 text-gray-400">
        <h4 className="font-sans font-semibold text-sm text-gray-300">💡 Customização Ativa ("Estrutura Modular")</h4>
        <p className="text-xs leading-relaxed mt-1 text-gray-400">
          Esta tela segue o padrão curricular modular de ensino médio em informática. Novos conteúdos, roteiros de aula ou fluxos de streaming Google Stitch podem ser expandidos e integrados em sua respectiva aba adicionando objetos à coleção estática.
        </p>
      </div>

    </div>
  );
};
