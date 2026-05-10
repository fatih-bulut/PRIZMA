"use client";

// ============================================================
// PRIZMA — Student Task Screen
// ============================================================

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  BookOpen,
  MessageCircle,
  CheckCircle2,
  HelpCircle,
  ChevronRight,
  Clock,
  Target,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { mockTasks } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import SocraticChat from "@/components/dashboard/socratic-chat";
import { loadGeneratedTasks } from "@/lib/generated-tasks";
import { Task } from "@/types";

export default function TaskPage() {
  const params = useParams<{ id?: string }>();
  const taskId = params?.id;
  const [generatedTasks, setGeneratedTasks] = useState<Task[]>([]);

  useEffect(() => {
    setGeneratedTasks(loadGeneratedTasks());
  }, []);

  const allTasks = useMemo(() => [...mockTasks, ...generatedTasks], [generatedTasks]);

  const task = allTasks.find((t) => t.id === taskId) ?? allTasks[2] ?? mockTasks[2];
  const userId = "s1";
  const assignmentTasks = allTasks
    .filter((t) => t.assignmentId === task.assignmentId)
    .sort((a, b) => a.order - b.order);
  const currentTaskIndex = assignmentTasks.findIndex((t) => t.id === task.id);
  const prevTask = currentTaskIndex > 0 ? assignmentTasks[currentTaskIndex - 1] : null;
  const nextTask =
    currentTaskIndex >= 0 && currentTaskIndex < assignmentTasks.length - 1
      ? assignmentTasks[currentTaskIndex + 1]
      : null;
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showReflection, setShowReflection] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleRevealHint = () => {
    if (revealedHints < task.hints.length) {
      setRevealedHints(revealedHints + 1);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer) {
      setIsCorrect(selectedAnswer === task.correctAnswer);
      setTimeout(() => setShowReflection(true), 1500);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Task Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/app/student/dashboard"
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Geri dön"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <h1 className="text-lg font-bold text-[#0F1729]">{task.title}</h1>
          <p className="text-xs text-slate-400">{task.subject} · Adım {task.order}/{task.totalSteps}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Clock className="w-4 h-4" />
          <span>~5 dk</span>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center gap-1 mb-8 px-1">
        {Array.from({ length: task.totalSteps }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 rounded-full flex-1 transition-all duration-300",
              i < task.order - 1
                ? "bg-emerald-400"
                : i === task.order - 1
                ? "bg-[#4A6FA5]"
                : "bg-slate-200"
            )}
          />
        ))}
      </div>

      {/* Task Quick Navigation */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {assignmentTasks.map((item) => (
          <Link
            key={item.id}
            href={`/app/student/task/${item.id}`}
            className={cn(
              "px-3 py-2 rounded-lg text-xs font-bold border transition-colors",
              item.id === task.id
                ? "bg-[#4A6FA5] text-white border-[#4A6FA5]"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
          >
            Soru {item.order}
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Question Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 md:p-8 rounded-2xl bg-white border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#4A6FA5]/10 flex items-center justify-center">
                <HelpCircle className="w-4 h-4 text-[#4A6FA5]" />
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Soru</span>
            </div>

            {task.sourceDocumentId && task.sourcePage && (
              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Kaynak PDF Görseli (Sayfa {task.sourcePage})</span>
                  <a
                    href={`/api/documents/page?documentId=${task.sourceDocumentId}&page=${task.sourcePage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[#4A6FA5] hover:text-[#3B5998]"
                  >
                    Yeni sekmede aç
                  </a>
                </div>
                <img
                  src={`/api/documents/page?documentId=${task.sourceDocumentId}&page=${task.sourcePage}`}
                  alt={`Soru kaynak sayfası ${task.sourcePage}`}
                  className="w-full rounded-lg border border-slate-200"
                  loading="lazy"
                />
              </div>
            )}

            <h2 className="text-xl font-bold text-[#0F1729] mb-8 leading-relaxed">
              {task.question}
            </h2>

            {/* Answer Options */}
            {task.options && (
              <div className="space-y-3">
                {task.options.map((opt, i) => (
                  <button
                    key={opt}
                    onClick={() => !isCorrect && setSelectedAnswer(opt)}
                    disabled={isCorrect !== null}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
                      selectedAnswer === opt && isCorrect === null
                        ? "border-[#4A6FA5] bg-[#4A6FA5]/5"
                        : isCorrect !== null && opt === task.correctAnswer
                        ? "border-emerald-400 bg-emerald-50"
                        : isCorrect === false && selectedAnswer === opt
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold",
                        selectedAnswer === opt && isCorrect === null
                          ? "bg-[#4A6FA5] text-white"
                          : isCorrect !== null && opt === task.correctAnswer
                          ? "bg-emerald-400 text-white"
                          : isCorrect === false && selectedAnswer === opt
                          ? "bg-red-400 text-white"
                          : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className={cn(
                      "text-sm font-medium",
                      selectedAnswer === opt ? "text-[#0F1729]" : "text-slate-600"
                    )}>
                      {opt}
                    </span>
                    {isCorrect !== null && opt === task.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Submit / Next */}
            <div className="flex items-center justify-between mt-8">
              <div className="text-xs text-slate-400">
                {selectedAnswer ? "Cevabını seçtin" : "Bir seçenek belirle"}
              </div>
              {isCorrect === null ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200",
                    selectedAnswer
                      ? "bg-[#4A6FA5] text-white hover:bg-[#3B5998] shadow-lg shadow-blue-500/20"
                      : "bg-slate-100 text-slate-400 cursor-not-allowed"
                  )}
                >
                  Kontrol Et
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  {prevTask && (
                    <Link
                      href={`/app/student/task/${prevTask.id}`}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-all"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Önceki Soru
                    </Link>
                  )}
                  {nextTask ? (
                    <Link
                      href={`/app/student/task/${nextTask.id}`}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 transition-all"
                    >
                      Sonraki Soru
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <Link
                      href="/app/student/dashboard"
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 transition-all"
                    >
                      Panele Dön
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Result Feedback */}
          <AnimatePresence>
            {isCorrect !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "p-5 rounded-2xl border",
                  isCorrect
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-amber-50 border-amber-200"
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Lightbulb className="w-5 h-5 text-amber-500" />
                  )}
                  <span className={cn("font-bold text-sm", isCorrect ? "text-emerald-700" : "text-amber-700")}>
                    {isCorrect ? "Harika! Doğru cevap! 🎉" : "Yaklaştın! Tekrar dene veya ipuçlarına göz at."}
                  </span>
                </div>
                <p className={cn("text-xs", isCorrect ? "text-emerald-600" : "text-amber-600")}>
                  {isCorrect
                    ? "Kesirlerle çarpma konusunu iyi kavramışsın. Bir sonraki soruya geçebilirsin."
                    : "Kesirlerde çarpma yaparken payları birbiriyle, paydaları birbiriyle çarpmayı hatırla."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reflection Section */}
          <AnimatePresence>
            {showReflection && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm"
              >
                <h3 className="text-sm font-bold text-[#0F1729] mb-4">📝 Öz Değerlendirme</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-500 mb-2 block">Bu soruda nerede zorlandın?</label>
                    <textarea
                      placeholder="Örn: Paydaları eşitlerken zorlandım..."
                      className="w-full p-3 text-sm border border-slate-200 rounded-xl resize-none h-20 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 mb-2 block">Hangi ipucu en çok yardımcı oldu?</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map((i) => (
                        <button
                          key={i}
                          className="px-3 py-2 text-xs rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                        >
                          Seviye {i}
                        </button>
                      ))}
                      <button className="px-3 py-2 text-xs rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors">
                        Hiçbiri
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Socratic Chat Panel */}
        <div className="space-y-4">
          <SocraticChat 
            userId={userId}
            conversationScopeId={task.id}
            taskContext={{
              question: task.question,
              options: task.options,
              subject: task.subject
            }} 
          />
          
          {/* Focus Mode Info */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#4A6FA5]" />
              <span className="text-xs font-semibold text-slate-600">Odak Modu</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tek göreve odaklanmak istersen, üst çubuktaki mod seçiciden &quot;Odak&quot; modunu etkinleştirebilirsin.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
