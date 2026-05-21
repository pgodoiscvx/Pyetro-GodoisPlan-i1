import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./components/Home";
import { SubjectSelection } from "./components/SubjectSelection";
import { SubjectTopics } from "./components/SubjectTopics";
import { StudyArea } from "./components/StudyArea";
import { CURRICULUM } from "./data/curriculum";
import { Subject, Topic } from "./types";

export default function App() {
  // Navigation States
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const [currentSubject, setCurrentSubject] = useState<Subject | null>(null);
  const [currentTopic, setCurrentTopic] = useState<Topic | null>(null);

  // Track completed topic IDs persistently
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>([]);

  // Load completed items on initialization
  useEffect(() => {
    try {
      const stored = localStorage.getItem("gotwo-completed-topics");
      if (stored) {
        setCompletedTopicIds(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read localstorage progress", e);
    }
  }, []);

  // Save progress changes
  const saveProgress = (updatedIds: string[]) => {
    setCompletedTopicIds(updatedIds);
    try {
      localStorage.setItem("gotwo-completed-topics", JSON.stringify(updatedIds));
    } catch (e) {
      console.error("Could not write localstorage progress", e);
    }
  };

  // Toggle complete trigger
  const handleToggleCompleteTopic = (topicId: string, e: any) => {
    if (e && e.stopPropagation) {
      e.stopPropagation();
    }
    
    let updated;
    if (completedTopicIds.includes(topicId)) {
      updated = completedTopicIds.filter(id => id !== topicId);
    } else {
      updated = [...completedTopicIds, topicId];
    }
    saveProgress(updated);
  };

  // Navigation handlers
  const handleSelectYear = (year: number) => {
    setCurrentYear(year);
    setCurrentSubject(null);
    setCurrentTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectSubject = (subject: Subject) => {
    setCurrentSubject(subject);
    setCurrentTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectTopic = (topic: Topic) => {
    setCurrentTopic(topic);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateHome = () => {
    setCurrentYear(null);
    setCurrentSubject(null);
    setCurrentTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateBackToSubjects = () => {
    setCurrentSubject(null);
    setCurrentTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateBackToTopics = () => {
    setCurrentTopic(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Find active subject's topics list for sidebar/module toggling inside the workspace
  const getActiveSubjectTopics = (): Topic[] => {
    if (!currentSubject) return [];
    return currentSubject.topics;
  };

  // Locate the subjects of the selected year
  const activeYearCurriculum = currentYear 
    ? CURRICULUM.find(c => c.year === currentYear) 
    : null;
  const subjects = activeYearCurriculum ? activeYearCurriculum.subjects : [];

  return (
    <div 
      id="app-root-frame" 
      className="flex min-h-screen flex-col bg-[#0d0e12] font-sans text-gray-200 antialiased selection:bg-emerald-500/20 selection:text-emerald-300"
    >
      {/* Shared Nav Header */}
      <Header
        currentYear={currentYear}
        currentSubjectName={currentSubject ? currentSubject.name : null}
        currentTopicName={currentTopic ? currentTopic.title : null}
        onNavigateHome={handleNavigateHome}
        onNavigateBackToSubjects={handleNavigateBackToSubjects}
        onNavigateBackToTopics={handleNavigateBackToTopics}
      />

      {/* Main viewport with animated CSS transitions */}
      <main id="main-content-layout" className="flex-grow">
        <div className="animate-fade-in transition-all duration-350">
          
          {/* View Router */}
          {currentTopic !== null && currentSubject !== null ? (
            <StudyArea
              topic={currentTopic}
              allSubjectTopics={getActiveSubjectTopics()}
              onSelectTopic={handleSelectTopic}
              onBack={handleNavigateBackToTopics}
              completedTopicIds={completedTopicIds}
              onToggleCompleteTopic={handleToggleCompleteTopic}
            />
          ) : currentSubject !== null && currentYear !== null ? (
            <SubjectTopics
              subject={currentSubject}
              onSelectTopic={handleSelectTopic}
              onBack={handleNavigateBackToSubjects}
              completedTopicIds={completedTopicIds}
              onToggleCompleteTopic={handleToggleCompleteTopic}
            />
          ) : currentYear !== null ? (
            <SubjectSelection
              yearNum={currentYear}
              subjects={subjects}
              onSelectSubject={handleSelectSubject}
              onBack={handleNavigateHome}
              completedTopicIds={completedTopicIds}
            />
          ) : (
            <Home onSelectYear={handleSelectYear} />
          )}

        </div>
      </main>

      {/* Shared Footer block */}
      <Footer onNavigateHome={handleNavigateHome} />
    </div>
  );
}
