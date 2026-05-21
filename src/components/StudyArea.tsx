import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Volume2, 
  Maximize2, 
  FileText, 
  MessageSquare, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  Save, 
  CheckCircle, 
  Circle, 
  Send, 
  ThumbsUp, 
  Sparkles,
  Layers,
  Video
} from "lucide-react";
import { Topic, Note, Question } from "../types";

interface StudyAreaProps {
  topic: Topic;
  allSubjectTopics: Topic[];
  onSelectTopic: (topic: Topic) => void;
  onBack: () => void;
  completedTopicIds: string[];
  onToggleCompleteTopic: (topicId: string, e: any) => void;
}

export const StudyArea: React.FC<StudyAreaProps> = ({
  topic,
  allSubjectTopics,
  onSelectTopic,
  onBack,
  completedTopicIds,
  onToggleCompleteTopic,
}) => {
  // Navigation Index
  const currentIndex = allSubjectTopics.findIndex((t) => t.id === topic.id);
  const nextTopic = currentIndex < allSubjectTopics.length - 1 ? allSubjectTopics[currentIndex + 1] : null;
  const prevTopic = currentIndex > 0 ? allSubjectTopics[currentIndex - 1] : null;

  // Tabs: "notes" or "chat"
  const [activeTab, setActiveTab] = useState<"notes" | "chat">("notes");

  // Video state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [videoQuality, setVideoQuality] = useState<string>(topic.selectedQuality);
  const [volume, setVolume] = useState<number>(80);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Notes state
  const [noteContent, setNoteContent] = useState<string>("");
  const [showSavedFeedback, setShowSavedFeedback] = useState<boolean>(false);

  // Chat Q&A state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newQuestionText, setNewQuestionText] = useState<string>("");
  const [authorName, setAuthorName] = useState<string>("");

  // Slide state
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [slideZoom, setSlideZoom] = useState<number>(100);

  // Load state and mock questions on topic change
  useEffect(() => {
    // Load note
    const savedNotes = localStorage.getItem(`gotwo-notes-${topic.id}`);
    if (savedNotes) {
      setNoteContent(savedNotes);
    } else {
      setNoteContent("");
    }
    setShowSavedFeedback(false);

    // Initial default questions for this topic to look authentic and active
    const defaultQuestions: Question[] = [
      {
        id: `q-1-${topic.id}`,
        topicId: topic.id,
        author: "Lucas Silveira (Inf 2025)",
        text: `Galera, o professor costuma cobrar essa parte teórica do slide ${topic.slides[0]?.page || 1} na prova ou foca mais na parte resolutiva direta?`,
        timestamp: "Há 2 horas",
        likes: 5,
      },
      {
        id: `q-2-${topic.id}`,
        topicId: topic.id,
        author: "Fernanda Costa (Apoio Monitoria)",
        text: `Fiz um resumo em PDF que complementa essa aula, se alguém quiser me manda mensagem no grupo de Whats da Informática!`,
        timestamp: "Há 1 dia",
        likes: 9,
      }
    ];

    const savedQuestions = localStorage.getItem(`gotwo-questions-${topic.id}`);
    if (savedQuestions) {
      setQuestions(JSON.parse(savedQuestions));
    } else {
      setQuestions(defaultQuestions);
      localStorage.setItem(`gotwo-questions-${topic.id}`, JSON.stringify(defaultQuestions));
    }

    // Reset slide and video
    setCurrentSlideIndex(0);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  }, [topic]);

  // Video Time update listener
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  // Toggle Video play status
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  // Seek video timeline
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  // Change volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val / 100;
    }
  };

  // Save notepad content
  const handleSaveNotes = () => {
    localStorage.setItem(`gotwo-notes-${topic.id}`, noteContent);
    setShowSavedFeedback(true);
    setTimeout(() => {
      setShowSavedFeedback(false);
    }, 2500);
  };

  // Submit dynamic Q&A question
  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const author = authorName.trim() || "Estudante Anônimo";
    const newQ: Question = {
      id: `q-user-${Date.now()}`,
      topicId: topic.id,
      author: `${author} (Você)`,
      text: newQuestionText.trim(),
      timestamp: "Agora mesmo",
      likes: 0,
    };

    const updated = [newQ, ...questions];
    setQuestions(updated);
    localStorage.setItem(`gotwo-questions-${topic.id}`, JSON.stringify(updated));
    setNewQuestionText("");
    setAuthorName("");
  };

  // Upvote Question
  const handleUpvoteQuestion = (qId: string) => {
    const updated = questions.map((q) => {
      if (q.id === qId) {
        return { ...q, likes: q.likes + 1 };
      }
      return q;
    });
    setQuestions(updated);
    localStorage.setItem(`gotwo-questions-${topic.id}`, JSON.stringify(updated));
  };

  // Video Time Formatter
  const formatTime = (timeInSeconds: number) => {
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Material download simulation
  const handleDownloadPDF = () => {
    // Generate a beautiful simulated alerts box
    alert(
      `📥 [Gotwo Estudos — IFFar SAN]\n\nO download do arquivo de estudos correspondente foi iniciado:\n➡ "${topic.title.toLowerCase().replace(/ /g, "_")}.pdf"\n\nEstude offline e faça as revisões recomendadas!`
    );
  };

  const isCompleted = completedTopicIds.includes(topic.id);

  return (
    <div id="study-area-workspace" className="flex flex-col gap-6 px-4 py-6 md:px-8">
      
      {/* Top Module Navigation & Info Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-white/[0.01] p-4 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Left Back and title */}
        <div className="flex items-center gap-3">
          <button
            id="back-to-topics-list-btn"
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/5 bg-white/5 text-gray-400 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">
              <Video className="h-3 w-3" /> Módulo {currentIndex + 1} de {allSubjectTopics.length}
            </div>
            <h2 className="font-sans font-bold text-sm text-white sm:text-base mt-0.5 truncate max-w-[280px] sm:max-w-[400px]">
              {topic.title}
            </h2>
          </div>
        </div>

        {/* Middle Complete Status Action */}
        <div className="flex items-center gap-4 sm:ml-auto">
          <button
            id="workspace-toggle-completion"
            onClick={(e) => onToggleCompleteTopic(topic.id, e)}
            className={`cursor-pointer flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
              isCompleted 
                ? "bg-emerald-400/10 border border-emerald-500/20 text-emerald-400" 
                : "bg-white/5 border border-white/5 text-gray-400 hover:text-white"
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                Tema Concluído!
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" />
                Marcar Como Concluído
              </>
            )}
          </button>

          {/* Module Prev/Next Toggles */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl">
            <button
              onClick={() => prevTopic && onSelectTopic(prevTopic)}
              disabled={!prevTopic}
              className={`flex h-8 w-8 items-center justify-center rounded-lg font-bold transition ${
                prevTopic ? "text-white hover:bg-white/10 cursor-pointer" : "text-gray-75 * text-gray-700 cursor-not-allowed"
              }`}
              title="Módulo Anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-gray-500 px-1 font-semibold">
              {currentIndex + 1}/{allSubjectTopics.length}
            </span>
            <button
              onClick={() => nextTopic && onSelectTopic(nextTopic)}
              disabled={!nextTopic}
              className={`flex h-8 w-8 items-center justify-center rounded-lg font-bold transition ${
                nextTopic ? "text-white hover:bg-white/10 cursor-pointer" : "text-gray-75 * text-gray-700 cursor-not-allowed"
              }`}
              title="Próximo Módulo"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* LEFT COLUMN: Google Stitch Streaming Player & Interactive Drawer (Notes/Chat) */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          
          {/* Custom Video Box */}
          <div id="video-stream-container" className="group relative overflow-hidden rounded-2xl border border-white/5 bg-black ratio-video">
            <video
              ref={videoRef}
              src={topic.videoUrl}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onClick={togglePlay}
              className="w-full h-auto aspect-video object-cover cursor-pointer"
            />

            {/* Google Stitch Streaming Quality Badge Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1.5 text-[10px] font-mono font-semibold text-emerald-400 backdrop-blur-md border border-emerald-500/10">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              Stitch Flow: {videoQuality}
            </div>

            {/* Simulated Watermark IFFar */}
            <div className="absolute top-4 right-4 z-20 font-mono text-[9px] text-white/20 select-none uppercase tracking-widest font-black pointer-events-none">
              IFFar SAN Stream
            </div>

            {/* Custom Modern Video Control Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-3 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-4 opacity-100 transition duration-300 md:opacity-0 md:group-hover:opacity-100">
              
              {/* Scrubber Range */}
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  step="0.1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-emerald-400 outline-none transition hover:bg-white/30"
                />
              </div>

              {/* Toggles bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={togglePlay}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black hover:scale-105 transition active:scale-95"
                  >
                    {isPlaying ? <Pause className="h-4 w-4 fill-current text-black" /> : <Play className="h-4 w-4 fill-current text-black translate-x-[1px]" />}
                  </button>

                  {/* Volume Slider */}
                  <div className="flex items-center gap-2 text-white">
                    <Volume2 className="h-4 w-4 text-gray-400" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-16 h-1 bg-white/20 accent-white rounded-full appearance-none outline-none"
                    />
                  </div>

                  {/* Timer */}
                  <span className="font-mono text-xs text-gray-400">
                    {formatTime(currentTime)} / {formatTime(duration || 1500)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Google Stitch Dynamic Quality Select Box */}
                  <div className="relative">
                    <select
                      value={videoQuality}
                      onChange={(e) => setVideoQuality(e.target.value)}
                      className="cursor-pointer rounded-lg bg-white/10 border border-white/5 opacity-80 px-2 py-1 text-[10px] font-mono text-white outline-none hover:bg-white/15 hover:opacity-100 transition"
                      title="Qualidade Adaptativa Inteligente (Google Stitch)"
                    >
                      {topic.stitchQualityOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0d0e12] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.requestFullscreen().catch(() => {});
                      }
                    }}
                    className="text-gray-400 hover:text-white transition"
                    title="Tela Cheia"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-col gap-4">
            <div className="flex border-b border-white/5 font-mono text-xs">
              <button
                onClick={() => setActiveTab("notes")}
                className={`cursor-pointer flex items-center gap-2 px-4 py-3 border-b-2 transition ${
                  activeTab === "notes"
                    ? "border-emerald-400 text-emerald-400 bg-white/[0.01]"
                    : "border-transparent text-gray-500 hover:text-gray-300"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Minhas Anotações
              </button>
              <button
                onClick={() => setActiveTab("chat")}
                className={`cursor-pointer flex items-center gap-2 px-4 py-3 border-b-2 transition ${
                  activeTab === "chat"
                    ? "border-emerald-400 text-emerald-400 bg-white/[0.01]"
                    : "border-transparent text-gray-500 hover:text-gray-300"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Fórum de Dúvidas ({questions.length})
              </button>
            </div>

            {/* TAB CONTENT: Notes */}
            {activeTab === "notes" && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gray-500">
                    Último salvamento: LocalStorage ativo
                  </span>
                  {showSavedFeedback && (
                    <span className="font-mono text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 animate-bounce" /> Salvo com sucesso!
                    </span>
                  )}
                </div>

                <div className="relative rounded-2xl border border-white/5 bg-white/[0.015] p-1 overflow-hidden focus-within:border-emerald-500/20 transition">
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Escreva suas anotações teóricas sobre esse conteúdo aqui. Elas serão salvas automaticamente por tópico para suas revisões de prova!"
                    rows={6}
                    className="w-full resize-none border-0 bg-transparent p-4 font-sans text-sm text-gray-300 outline-none placeholder:text-gray-600 focus:ring-0"
                  />
                  <div className="flex justify-end border-t border-white/5 p-2 bg-[#0a0b0e]">
                    <button
                      onClick={handleSaveNotes}
                      className="cursor-pointer flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 font-mono text-xs font-bold text-[#0d0e12] hover:bg-emerald-300 transition"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Salvar Anotação
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Chat Forum */}
            {activeTab === "chat" && (
              <div className="flex flex-col gap-4">
                
                {/* Submit Question Form */}
                <form onSubmit={handleSubmitQuestion} className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/[0.01] p-4">
                  <h4 className="font-sans font-semibold text-xs text-gray-300">Tem alguma dúvida sobre este conteúdo? Envie aqui!</h4>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Seu nome (ex: Thiago, Inf 2)"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="rounded-xl border border-white/5 bg-white/5 px-3 py-2 font-mono text-xs text-white outline-none focus:border-emerald-500/20"
                    />
                    <div className="sm:col-span-2 relative flex items-center">
                      <input
                        type="text"
                        placeholder="Digite aqui sua pergunta conceitual..."
                        value={newQuestionText}
                        onChange={(e) => setNewQuestionText(e.target.value)}
                        className="w-full rounded-xl border border-white/5 bg-white/5 pl-3 pr-10 py-2 text-xs text-white outline-none focus:border-emerald-500/20"
                        required
                      />
                      <button
                        type="submit"
                        className="absolute right-2 text-emerald-400 hover:text-emerald-300 cursor-pointer"
                        title="Enviar dúvida"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </form>

                {/* Questions timeline */}
                <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1">
                  {questions.length === 0 ? (
                    <p className="text-center text-xs text-gray-650 py-10">Tudo limpo por aqui. Seja o primeiro a perguntar!</p>
                  ) : (
                    questions.map((q) => (
                      <div key={q.id} className="rounded-xl border border-white/5 bg-white/[0.015] p-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold text-gray-400">{q.author}</span>
                          <span className="font-mono text-[10px] text-gray-600">{q.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">{q.text}</p>
                        
                        <div className="flex items-center gap-4 mt-1">
                          <button
                            type="button"
                            onClick={() => handleUpvoteQuestion(q.id)}
                            className="flex items-center gap-1.5 font-mono text-[10px] text-gray-400 hover:text-emerald-400 transition cursor-pointer"
                          >
                            <ThumbsUp className="h-3.5 w-3.5" />
                            Gostei ({q.likes})
                          </button>
                          <span className="text-[10px] text-gray-700">• Respondida por alunos</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Slides & Support Materials PDF Display */}
        <div id="slides-viewer-panel" className="flex flex-col gap-6 lg:col-span-5">
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-sans font-bold text-sm text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                Material de Apoio e Slides
              </h3>
              
              <button
                id="btn-download-pdf"
                onClick={handleDownloadPDF}
                className="group flex items-center gap-1.5 rounded-lg bg-blue-500/10 border border-blue-500/15 text-blue-400 px-2.5 py-1 text-[11px] font-mono font-semibold hover:bg-blue-500/25 transition cursor-pointer"
              >
                <Download className="h-3 w-3" />
                Baixar PDF
              </button>
            </div>

            {/* Slides Presentation Screen Block */}
            <div className="relative rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.015] to-[#13141a] p-4 overflow-hidden shadow-xl min-h-[380px] flex flex-col justify-between">
              
              {/* Slides Controller Header utility */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-mono text-[10px] text-gray-500">
                  Cadernos Acadêmicos IFFar SAN — Slide {currentSlideIndex + 1} de {topic.slides.length}
                </span>

                {/* Zoom tools */}
                <div className="flex items-center gap-2 font-mono text-[10px] bg-white/5 p-1 rounded-lg">
                  <button 
                    onClick={() => setSlideZoom(Math.max(100, slideZoom - 25))} 
                    className="p-1 hover:text-white text-gray-400 transition"
                    title="Diminuir"
                  >
                    <ZoomOut className="h-3 w-3" />
                  </button>
                  <span className="text-white px-0.5 font-semibold">{slideZoom}%</span>
                  <button 
                    onClick={() => setSlideZoom(Math.min(150, slideZoom + 25))} 
                    className="p-1 hover:text-white text-gray-400 transition"
                    title="Aumentar"
                  >
                    <ZoomIn className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Core Slide Content Display */}
              <div className="my-6 flex items-center justify-center flex-grow overflow-auto">
                <div 
                  className="rounded-xl bg-[#090b0e] border border-white/5 p-6 w-full max-w-md transition-all duration-300 select-all"
                  style={{ transform: `scale(${slideZoom / 100})` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-400 font-bold border border-emerald-400/25">
                      PÁGINA {topic.slides[currentSlideIndex]?.page || 1}
                    </span>
                    <h4 className="font-sans font-bold text-xs text-white truncate max-w-[200px]">
                      {topic.slides[currentSlideIndex]?.title}
                    </h4>
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-gray-300 font-medium whitespace-pre-line antialiased">
                    {topic.slides[currentSlideIndex]?.content}
                  </p>
                </div>
              </div>

              {/* Slider Footer controls pagination */}
              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <button
                  disabled={currentSlideIndex === 0}
                  onClick={() => setCurrentSlideIndex(currentSlideIndex - 1)}
                  className={`flex h-8 items-center gap-1 rounded-lg px-2.5 font-mono text-[10px] font-bold transition ${
                    currentSlideIndex > 0 
                      ? "text-white bg-white/5 hover:bg-white/10 cursor-pointer" 
                      : "text-gray-700 bg-white/[0.01] cursor-not-allowed"
                  }`}
                >
                  <ChevronLeft className="h-3 w-3" />
                  Anterior
                </button>

                <div className="flex gap-1.5">
                  {topic.slides.map((_, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => setCurrentSlideIndex(sIdx)}
                      className={`h-2 w-2 rounded-full transition-all duration-200 ${
                        currentSlideIndex === sIdx ? "bg-emerald-400 w-4" : "bg-neutral-800"
                      }`}
                    />
                  ))}
                </div>

                <button
                  disabled={currentSlideIndex === topic.slides.length - 1}
                  onClick={() => setCurrentSlideIndex(currentSlideIndex + 1)}
                  className={`flex h-8 items-center gap-1 rounded-lg px-2.5 font-mono text-[10px] font-bold transition ${
                    currentSlideIndex < topic.slides.length - 1 
                      ? "text-white bg-white/5 hover:bg-white/10 cursor-pointer" 
                      : "text-gray-700 bg-white/[0.01] cursor-not-allowed"
                  }`}
                >
                  Próximo
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>

            </div>
          </div>

          {/* Guidelines / Tips box */}
          <div className="rounded-xl border border-white/5 bg-white/[0.01] p-4 text-xs text-gray-500 leading-relaxed flex flex-col gap-2">
            <div className="h-5 w-fit rounded-md bg-blue-500/10 border border-blue-500/25 px-2 py-0.5 font-mono text-[9px] font-black tracking-wider text-blue-400 uppercase">
              Roteiro Recomendado
            </div>
            <p className="text-gray-400">
              Acompanhe os slides teóricos à direita enquanto confere a videoaula didática no player do Google Stitch. Faça anotações ativas dos conceitos de fórmula e conceitos chaves.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
