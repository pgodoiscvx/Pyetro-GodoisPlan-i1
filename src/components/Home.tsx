import React from "react";
import { GraduationCap, ArrowUpRight, Cpu, Film, BookMarked, MessageSquare } from "lucide-react";

interface HomeProps {
  onSelectYear: (year: number) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectYear }) => {
  return (
    <div id="home-view" className="relative flex flex-col gap-16 px-6 py-12 md:py-20">
      
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute top-1/2 right-10 -z-10 h-72 w-72 rounded-full bg-blue-500/5 blur-[100px]" />

      {/* Hero Section */}
      <div className="mx-auto max-w-4xl text-center flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-950/20 px-4 py-1.5 font-mono text-xs font-semibold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          De Aluno para Aluno
        </div>

        <h1 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Gotwo Estudos
        </h1>
        
        <p className="max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
          A plataforma definitiva de estudos e revisões criada <span className="text-emerald-400 font-medium">para e por estudantes</span> do curso <span className="text-white hover:underline cursor-pointer">Técnico em Informática do IFFar SAN</span>. Domine as matérias curriculares com videoaulas dinâmicas e materiais de apoio integrados.
        </p>

        {/* Origin / Institutional Highlight */}
        <div className="mt-2 text-center text-xs text-gray-500 font-mono flex items-center justify-center gap-1.5 flex-wrap">
          <span>IFFar - Campus Santo Ângelo (IFFar SAN)</span>
          <span className="text-gray-700">•</span>
          <span>Técnico Subsequente/Integrado em Informática</span>
        </div>
      </div>

      {/* Year Selection Section (1º, 2º, 3º Anos) */}
      <div className="mx-auto max-w-6xl w-full flex flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-sans text-xl font-bold tracking-tight text-white">Selecione seu Ano Letivo</h2>
          <p className="text-sm text-gray-400">Explore matérias correspondentes à grade oficial do Ensino Médio.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          
          {/* Card: 1º Ano */}
          <button
            id="btn-select-1-year"
            onClick={() => onSelectYear(1)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-left transition duration-300 hover:border-emerald-500/30 hover:bg-emerald-950/[0.05] hover:shadow-2xl hover:shadow-emerald-500/[0.02] cursor-pointer"
          >
            {/* Glowing effect inside */}
            <div className="absolute -right-20 -top-20 -z-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition duration-300 group-hover:bg-emerald-500/20" />
            
            <div className="flex flex-col gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500/10 to-teal-500/20 text-emerald-400 border border-emerald-500/20">
                <span className="font-mono text-lg font-bold">1º</span>
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">1º Ano Ensino Médio</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  Ideal para consolidação do ciclo basal. Descubra cinemática vetorial, funções afins, citologia e Grécia Antiga.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between font-mono text-xs font-semibold text-emerald-400">
              <span>Iniciar jornada</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>

          {/* Card: 2º Ano */}
          <button
            id="btn-select-2-year"
            onClick={() => onSelectYear(2)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-left transition duration-300 hover:border-blue-500/30 hover:bg-blue-950/[0.03] hover:shadow-2xl hover:shadow-blue-500/[0.02] cursor-pointer"
          >
            <div className="absolute -right-20 -top-20 -z-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition duration-300 group-hover:bg-blue-500/20" />
            
            <div className="flex flex-col gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-500/10 to-cyan-500/20 text-blue-400 border border-blue-500/20">
                <span className="font-mono text-lg font-bold">2º</span>
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-white group-hover:text-blue-400 transition-colors">2º Ano Ensino Médio</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  Conexões e aprofundamento. Mergulhe em trigonometria planar, termologia aplicada, soluções químicas e romantismo.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between font-mono text-xs font-semibold text-blue-400">
              <span>Acessar matérias</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>

          {/* Card: 3º Ano */}
          <button
            id="btn-select-3-year"
            onClick={() => onSelectYear(3)}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 text-left transition duration-300 hover:border-purple-500/30 hover:bg-purple-950/[0.03] hover:shadow-2xl hover:shadow-purple-500/[0.02] cursor-pointer"
          >
            <div className="absolute -right-20 -top-20 -z-10 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl transition duration-300 group-hover:bg-purple-500/20" />
            
            <div className="flex flex-col gap-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-500/10 to-pink-500/20 text-purple-400 border border-purple-500/20">
                <span className="font-mono text-lg font-bold">3º</span>
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-white group-hover:text-purple-400 transition-colors">3º Ano & Vestibulares</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  O ano final com revisão voltada ao ENEM. Foco em eletrodinâmica conceitual, geometria de sólidos e química orgânica.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between font-mono text-xs font-semibold text-purple-400">
              <span>Revisão focada</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </button>

        </div>
      </div>

      {/* Platform Features Grid */}
      <div className="mx-auto max-w-6xl w-full border-t border-white/5 pt-16 grid grid-cols-1 gap-8 md:grid-cols-4">
        
        {/* Feature 1 */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-emerald-400">
            <Film className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-sm text-white">Streaming Google Stitch</h4>
            <p className="mt-1 text-xs text-gray-405 leading-relaxed text-gray-400">
              Videoaulas rápidas com simulação de qualidade responsiva do G-Stitch para máxima performance de streaming.
            </p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-emerald-400">
            <BookMarked className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-sm text-white">Slides & PDFs</h4>
            <p className="mt-1 text-xs text-gray-405 leading-relaxed text-gray-400">
              Materiais de apoio e resumos pautados na grade do IFFar SAN para acompanhamento lado a lado da lição.
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-emerald-400">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-sm text-white">Caderno de Notas Auto</h4>
            <p className="mt-1 text-xs text-gray-450 leading-relaxed text-gray-400">
              Anote os pontos importantes de cada conteúdo com salvamento local automático para as revisões pré-prova.
            </p>
          </div>
        </div>

        {/* Feature 4 */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.02] border border-white/5 text-emerald-400">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-sans font-semibold text-sm text-white">Dúvidas Fórum</h4>
            <p className="mt-1 text-xs text-gray-450 leading-relaxed text-gray-400">
              Dúvidas frequentes de alunos e envio de questões simuladas de forma interativa por tópicos.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
