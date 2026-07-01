import { useState, useEffect } from "react";
import { TOPICS, ANSWERS_B1, ANSWERS_B2, ANSWERS_C1 } from "./data";
import { UserNotes, PracticeHistory } from "./types";
import Header from "./components/Header";
import TopicCard from "./components/TopicCard";
import PracticeTimer from "./components/PracticeTimer";
import ModelAnswerView from "./components/ModelAnswerView";
import StrategyTips from "./components/StrategyTips";
import { BookOpen, CheckCircle, ListChecks, HelpCircle, GraduationCap } from "lucide-react";

export default function App() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  
  // Local storage state initialization
  const [customNotes, setCustomNotes] = useState<UserNotes>(() => {
    try {
      const saved = localStorage.getItem("vstep_custom_notes");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [practicedHistory, setPracticedHistory] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("vstep_practiced_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save states to local storage on modification
  useEffect(() => {
    localStorage.setItem("vstep_custom_notes", JSON.stringify(customNotes));
  }, [customNotes]);

  useEffect(() => {
    localStorage.setItem("vstep_practiced_history", JSON.stringify(practicedHistory));
  }, [practicedHistory]);

  const activeTopic = TOPICS[activeIdx];
  const activeNotes = customNotes[activeTopic.id] || "";

  const handleNotesChange = (newNotes: string) => {
    setCustomNotes((prev) => ({
      ...prev,
      [activeTopic.id]: newNotes,
    }));
  };

  const handleTogglePracticed = (topicId: number) => {
    setPracticedHistory((prev) => {
      if (prev.includes(topicId)) {
        return prev.filter((id) => id !== topicId);
      } else {
        return [...prev, topicId];
      }
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-6 lg:p-8 selection:bg-indigo-100 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Responsive Header Banner */}
        <Header completedCount={practicedHistory.length} totalCount={TOPICS.length} />

        {/* Two-Column Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Interactive Sidebar Topic Library */}
          <aside className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 lg:sticky lg:top-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
              <ListChecks className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wider">
                Thư viện đề thi ({TOPICS.length})
              </h3>
            </div>

            {/* Scrollable List of Topics */}
            <nav className="flex flex-col gap-1.5 max-h-[340px] lg:max-h-[500px] overflow-y-auto pr-1">
              {TOPICS.map((topic, index) => {
                const isActive = activeIdx === index;
                const isCompleted = practicedHistory.includes(topic.id);
                
                return (
                  <button
                    key={topic.id}
                    onClick={() => setActiveIdx(index)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left border transition-all group cursor-pointer ${
                      isActive
                        ? "bg-indigo-50 border-indigo-200 text-indigo-900 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-300 ring-1 ring-indigo-500/20"
                        : "bg-white dark:bg-slate-950 border-slate-200/60 dark:border-slate-900 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 truncate pr-2">
                      <span className={`text-[9px] font-sans font-bold uppercase tracking-wider ${
                        isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"
                      }`}>
                        Chủ đề {index + 1}
                      </span>
                      <span className={`text-xs font-semibold truncate ${
                        isActive ? "text-indigo-950 dark:text-indigo-100 font-bold" : "text-slate-700 dark:text-slate-300"
                      }`}>
                        {topic.label}
                      </span>
                    </div>

                    {/* Completion indicator */}
                    <div className="shrink-0">
                      {isCompleted ? (
                        <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-50 dark:fill-slate-950 transition-colors" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-700 group-hover:border-indigo-400 transition-colors" />
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>
            
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-500 font-sans flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Dữ liệu đạt chuẩn cấu trúc VSTEP 2026</span>
            </div>
          </aside>

          {/* Right Column: Speaking Board & Dynamic Tools */}
          <main className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Split layout on tablets+ for Speaking topic card and countdown timer */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Dynamic Mindmap, topic title and brainstorm area */}
              <div className="md:col-span-8">
                <TopicCard
                  topic={activeTopic}
                  customNotes={activeNotes}
                  onNotesChange={handleNotesChange}
                  isPracticed={practicedHistory.includes(activeTopic.id)}
                  onTogglePracticed={() => handleTogglePracticed(activeTopic.id)}
                />
              </div>

              {/* Integrated audio-synthesizer timer */}
              <div className="md:col-span-4 md:sticky md:top-6">
                <PracticeTimer />
              </div>

            </div>

            {/* Model answers comparing panel (B1, B2, C1) and TEEC structural mapping */}
            <ModelAnswerView
              answerB1={ANSWERS_B1[activeTopic.id]}
              answerB2={ANSWERS_B2[activeTopic.id]}
              answerC1={ANSWERS_C1[activeTopic.id]}
              activeTopicLabel={activeTopic.label}
            />

            {/* Bento strategies grid */}
            <StrategyTips />

          </main>

        </div>
      </div>
    </div>
  );
}
