"use client";

// ============================================================
// PRIZMA — Teacher Assignments Page
// ============================================================

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, BookOpen, Clock, Filter, Upload, Sparkles, FileText } from "lucide-react";
import { mockAssignments, mockTasks } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { appendGeneratedTasks } from "@/lib/generated-tasks";
import { Assignment, Task } from "@/types";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

type ParsedQuestion = {
  number?: number;
  question: string;
  options?: string[];
  correctAnswer?: string;
  confidence?: number;
  qualitySignals?: string[];
  sourceDocumentId?: string;
  sourcePage?: number;
};

const MIN_CONFIDENCE = 0.45;

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [subject, setSubject] = useState("Matematik");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCreatingAssignment, setIsCreatingAssignment] = useState(false);
  const [parsedQuestions, setParsedQuestions] = useState<ParsedQuestion[]>([]);
  const [previewText, setPreviewText] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const nextOrder = useMemo(() => {
    const maxOrder = mockTasks.reduce((max, task) => Math.max(max, task.order), 0);
    return maxOrder + 1;
  }, []);

  const handleAnalyzeDocument = async () => {
    if (!selectedFile) {
      setStatusMessage("Lütfen önce bir dosya seç.");
      return;
    }

    setIsAnalyzing(true);
    setStatusMessage("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("/api/documents/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        setStatusMessage(data?.error ?? "Doküman analizi başarısız.");
        return;
      }

      setParsedQuestions(Array.isArray(data.parsedQuestions) ? data.parsedQuestions : []);
      setPreviewText(typeof data.previewText === "string" ? data.previewText : "");
      setStatusMessage(`Analiz tamamlandı. ${data.parsedQuestionCount ?? 0} soru bulundu.`);
    } catch {
      setStatusMessage("Analiz sırasında bir hata oluştu.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const buildTasksFromParsedQuestions = (assignmentId: string): Task[] => {
    const eligibleQuestions = parsedQuestions.filter((item) => (item.confidence ?? 1) >= MIN_CONFIDENCE);

    return eligibleQuestions.map((item, index) => {
      const options = Array.isArray(item.options) ? item.options.filter(Boolean) : [];
      const id = `gen-task-${Date.now()}-${index}`;

      return {
        id,
        assignmentId,
        title: `Döküman Sorusu ${index + 1}`,
        subject,
        type: options.length > 1 ? "multiple-choice" : "open-ended",
        question: item.question,
        sourceDocumentId: item.sourceDocumentId,
        sourcePage: item.sourcePage,
        options: options.length > 1 ? options : undefined,
        correctAnswer: options.length > 1 ? item.correctAnswer : undefined,
        hints: [
          {
            id: `hint-${id}`,
            level: 1,
            type: "nudge",
            content: "Soruyu adım adım düşün ve verilen bilgileri dikkatle kullan.",
            isUsed: false,
          },
        ],
        order: nextOrder + index,
        totalSteps: nextOrder + parsedQuestions.length,
        status: "locked",
      };
    });
  };

  const handleCreateAssignment = () => {
    if (parsedQuestions.length === 0) {
      setStatusMessage("Ödev oluşturmak için önce dokümanı analiz et.");
      return;
    }

    setIsCreatingAssignment(true);

    const assignmentId = `gen-assignment-${Date.now()}`;
    const generatedTasks = buildTasksFromParsedQuestions(assignmentId);
    if (generatedTasks.length === 0) {
      setStatusMessage("Yeterli kaliteye sahip soru bulunamadı. Lütfen farklı bir PDF veya daha net görüntü dene.");
      setIsCreatingAssignment(false);
      return;
    }
    const newAssignment: Assignment = {
      id: assignmentId,
      title: `${subject} - Otomatik Oluşturulan Ödev`,
      subject,
      description: `${generatedTasks.length} soruluk doküman analiz ödevi`,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: "pending",
      taskCount: generatedTasks.length,
      completedTaskCount: 0,
      difficulty: generatedTasks.length > 12 ? "hard" : generatedTasks.length > 6 ? "medium" : "easy",
      estimatedMinutes: Math.max(10, generatedTasks.length * 3),
    };

    appendGeneratedTasks(generatedTasks);
    setAssignments((prev) => [newAssignment, ...prev]);
    const skippedCount = parsedQuestions.length - generatedTasks.length;
    setStatusMessage(
      skippedCount > 0
        ? `Ödev oluşturuldu: ${generatedTasks.length} görev eklendi, ${skippedCount} düşük güvenli soru atlandı.`
        : `Ödev oluşturuldu ve ${generatedTasks.length} görev öğrencilere eklendi.`,
    );
    setIsCreatingAssignment(false);
  };

  const handleAddAsTasks = () => {
    if (parsedQuestions.length === 0) {
      setStatusMessage("Önce bir dokümanı analiz et.");
      return;
    }

    const generatedTasks = buildTasksFromParsedQuestions("a1");
    if (generatedTasks.length === 0) {
      setStatusMessage("Yeterli kaliteye sahip soru bulunamadı. Lütfen farklı bir PDF veya daha net görüntü dene.");
      return;
    }

    appendGeneratedTasks(generatedTasks);
    const skippedCount = parsedQuestions.length - generatedTasks.length;
    setStatusMessage(
      skippedCount > 0
        ? `${generatedTasks.length} soru görev olarak eklendi, ${skippedCount} düşük güvenli soru atlandı.`
        : `${generatedTasks.length} soru görev olarak eklendi. Öğrenci ekranında görünecek.`,
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1729]">Ödevler</h1>
          <p className="text-sm text-slate-400 mt-1">Tüm ödevleri yönet ve takip et</p>
        </div>
        <button
          onClick={handleCreateAssignment}
          disabled={isCreatingAssignment}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#4A6FA5] text-white font-semibold text-sm rounded-xl hover:bg-[#3B5998] transition-colors shadow-lg shadow-blue-500/20 disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none"
        >
          <Plus className="w-4 h-4" />
          {isCreatingAssignment ? "Oluşturuluyor..." : "Ödev Oluştur"}
        </button>
      </div>

      {/* Document Ingest */}
      <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#0F1729] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4A6FA5]" />
              Dokümandan Otomatik Soru Üret
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              PDF, DOCX, TXT ve görsel dosyaları analiz ederek soruları otomatik çıkarır.
            </p>
          </div>
          <button
            onClick={handleAnalyzeDocument}
            disabled={isAnalyzing}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#4A6FA5] text-white disabled:bg-slate-200 disabled:text-slate-500"
          >
            <Upload className="w-4 h-4" />
            {isAnalyzing ? "Analiz ediliyor..." : "Dokümanı Analiz Et"}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <label className="text-xs font-semibold text-slate-500">
            Doküman
            <input
              type="file"
              onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
              accept=".pdf,.docx,.txt,.md,.csv,.png,.jpg,.jpeg,.webp,.bmp,.tiff"
              className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-semibold"
            />
          </label>

          <label className="text-xs font-semibold text-slate-500">
            Ders
            <input
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="mt-1 w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20"
              placeholder="Örn: Matematik"
            />
          </label>
        </div>

        {statusMessage && (
          <div className="text-xs font-semibold text-[#4A6FA5] bg-[#4A6FA5]/10 border border-[#4A6FA5]/20 rounded-lg px-3 py-2">
            {statusMessage}
          </div>
        )}

        {parsedQuestions.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-700">Çıkarılan Sorular</h3>
              <button
                onClick={handleAddAsTasks}
                className="px-4 py-2 text-xs font-bold rounded-lg bg-emerald-500 text-white hover:bg-emerald-600"
              >
                Öğrencilere Görev Olarak Ekle
              </button>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {parsedQuestions.map((item, index) => (
                <div key={`parsed-${index}`} className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                  <p className="text-sm font-semibold text-slate-800">{index + 1}. {item.question}</p>
                  {typeof item.confidence === "number" && (
                    <p className={cn(
                      "mt-1 text-[11px] font-semibold",
                      item.confidence >= 0.7
                        ? "text-emerald-600"
                        : item.confidence >= MIN_CONFIDENCE
                        ? "text-amber-600"
                        : "text-red-600"
                    )}>
                      Güven: %{Math.round(item.confidence * 100)}
                      {item.confidence < MIN_CONFIDENCE ? " (önerilmez)" : ""}
                    </p>
                  )}
                  {item.sourcePage && (
                    <p className="mt-1 text-[11px] font-semibold text-slate-500">Kaynak sayfa: {item.sourcePage}</p>
                  )}
                  {item.options && item.options.length > 0 && (
                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                      {item.options.map((opt, optIndex) => (
                        <li key={`${index}-${optIndex}`}>• {opt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {!parsedQuestions.length && !!previewText && (
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600">
            <p className="font-semibold mb-1 flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Metin Önizleme</p>
            <p>{previewText}</p>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#4A6FA5]/10 text-[#4A6FA5] rounded-lg">
          Tümü
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          Aktif
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          Tamamlanan
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          <Filter className="w-4 h-4" />
          Filtrele
        </button>
      </div>

      {/* Assignment Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {assignments.map((assignment, i) => (
          <motion.div
            key={assignment.id}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-[#0F1729]">{assignment.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{assignment.subject}</p>
              </div>
              <span className={cn(
                "text-xs px-2.5 py-1 rounded-full font-medium",
                assignment.status === "completed" ? "bg-emerald-50 text-emerald-600" :
                assignment.status === "in-progress" ? "bg-blue-50 text-blue-600" :
                assignment.status === "overdue" ? "bg-red-50 text-red-600" :
                "bg-slate-50 text-slate-500"
              )}>
                {assignment.status === "completed" ? "Tamamlandı" :
                 assignment.status === "in-progress" ? "Devam Ediyor" :
                 assignment.status === "overdue" ? "Gecikmiş" : "Bekliyor"}
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">{assignment.description}</p>

            <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
              <div className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                {assignment.taskCount} görev
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {assignment.estimatedMinutes} dk
              </div>
              <div className="flex items-center gap-1">
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  assignment.difficulty === "easy" ? "bg-emerald-400" :
                  assignment.difficulty === "medium" ? "bg-amber-400" : "bg-red-400"
                )} />
                {assignment.difficulty === "easy" ? "Kolay" :
                 assignment.difficulty === "medium" ? "Orta" : "Zor"}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#4A6FA5] to-[#6B8FC5] rounded-full"
                  style={{ width: `${(assignment.completedTaskCount / assignment.taskCount) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-600">
                {Math.round((assignment.completedTaskCount / assignment.taskCount) * 100)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
