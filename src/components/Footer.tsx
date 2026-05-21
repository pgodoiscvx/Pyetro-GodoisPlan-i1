import React from "react";
import { GraduationCap, Heart, Info, BookOpen, MessageCircle } from "lucide-react";

interface FooterProps {
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateHome }) => {
  return (
    <footer id="main-app-footer" className="mt-auto border-t border-white/5 bg-[#090a0d] py-12 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-8">
          
          {/* Column 1: Core Brand Info */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div 
              onClick={onNavigateHome}
              className="flex cursor-pointer items-center gap-2.5 transition duration-200 hover:opacity-90"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-emerald-400 to-teal-500 text-[#0d0e12]">
                <GraduationCap className="h-4 w-4 stroke-[2.5]" />
              </div>
              <h2 className="font-sans font-bold text-base tracking-tight text-white">Gotwo Estudos</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-gray-400">
              Uma plataforma idealizada e desenvolvida de aluno para aluno por um estudante do curso de 
              <span className="text-emerald-400 font-medium"> Técnico em Informática Integrado ao Ensino Médio</span> no 
              <span className="text-white"> IFFar - Campus Santo Ângelo (IFFar SAN)</span>.
            </p>
            <div className="flex items-center gap-1.5 font-mono text-xs text-gray-500">
              Feito com <Heart className="h-3 w-3 text-red-500 fill-red-500 inline animate-pulse" /> em Santo Ângelo, RS.
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-400">Plataforma</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-500">
              <li>
                <button onClick={onNavigateHome} className="flex items-center gap-1.5 hover:text-white transition group">
                  <BookOpen className="h-3.5 w-3.5 group-hover:text-emerald-400 transition" />
                  Guia Principal
                </button>
              </li>
              <li>
                <span className="flex items-center gap-1.5 text-gray-650 cursor-help" title="Fluxos de streaming via Google Stitch integrados">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400"></span>
                  G-Stitch Ready
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Institutional and contact */}
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-400">Ensino e Parceria</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              O projeto estimula a monitoria digital e os estudos autodidatas dentro das diretrizes curriculares do Ensino Médio integrado do IFFar.
            </p>
            <div className="mt-1 rounded-lg bg-white/[0.02] border border-white/5 p-3 text-xs text-emerald-400/90 flex gap-2">
              <Info className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Material revisado e alinhado aos módulos letivos oficiais do IFFar SAN.</span>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 font-mono text-xs text-gray-600 sm:flex-row">
          <div>
            &copy; {new Date().getFullYear()} Gotwo Estudos. Alguns direitos reservados (estilo Open-Source acadêmico).
          </div>
          <div className="flex items-center gap-3">
            <span>Versão Acadêmica 1.2.0</span>
            <span className="h-3 w-px bg-white/5"></span>
            <span>IFFar - RS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
