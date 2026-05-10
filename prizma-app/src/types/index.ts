// ============================================================
// PRIZMA — Core Domain Types
// ============================================================

export type UserRole = "student" | "teacher" | "parent";

export type AdaptiveMode =
  | "standard"
  | "focus"
  | "reading-ease"
  | "low-stimulation"
  | "guided";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  preferredMode: AdaptiveMode;
  language: string;
  createdAt: string;
}

export interface StudentProfile extends UserProfile {
  role: "student";
  grade: number;
  classId: string;
  streak: number;
  totalXP: number;
  completedTasks: number;
  currentGoal: string;
  strengths: string[];
  supportAreas: string[];
}

export interface TeacherProfile extends UserProfile {
  role: "teacher";
  school: string;
  classes: ClassInfo[];
  totalStudents: number;
}

export interface ParentProfile extends UserProfile {
  role: "parent";
  children: ChildSummary[];
}

export interface ClassInfo {
  id: string;
  name: string;
  grade: number;
  studentCount: number;
  subject: string;
}

export interface ChildSummary {
  id: string;
  name: string;
  grade: number;
  avatar?: string;
  recentProgress: number;
  strengths: string[];
  supportAreas: string[];
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  status: "pending" | "in-progress" | "completed" | "overdue";
  taskCount: number;
  completedTaskCount: number;
  difficulty: "easy" | "medium" | "hard";
  estimatedMinutes: number;
}

export interface Task {
  id: string;
  assignmentId: string;
  title: string;
  subject: string;
  type: "multiple-choice" | "open-ended" | "matching" | "fill-blank" | "reading";
  question: string;
  content?: string;
  sourceDocumentId?: string;
  sourcePage?: number;
  options?: string[];
  correctAnswer?: string;
  hints: HintStep[];
  order: number;
  totalSteps: number;
  status: "locked" | "current" | "completed" | "skipped";
}

export interface HintStep {
  id: string;
  level: number;
  type: "nudge" | "explain" | "remind" | "simplify" | "example";
  content: string;
  isUsed: boolean;
}

export interface ProgressSummary {
  totalTasks: number;
  completedTasks: number;
  averageScore: number;
  streak: number;
  weeklyGoal: number;
  weeklyCompleted: number;
  subjectBreakdown: SubjectProgress[];
  recentActivity: ActivityEvent[];
}

export interface SubjectProgress {
  subject: string;
  completed: number;
  total: number;
  score: number;
  trend: "up" | "down" | "stable";
}

export interface ActivityEvent {
  id: string;
  type:
    | "task_completed"
    | "hint_used"
    | "assignment_started"
    | "streak_milestone"
    | "mode_changed"
    | "reflection_submitted";
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface FocusState {
  id: string;
  type:
    | "focus_state_changed"
    | "repeated_hint_request"
    | "long_idle"
    | "repeated_fail"
    | "teacher_override";
  description: string;
  suggestedMode: AdaptiveMode;
  timestamp: string;
  acknowledged: boolean;
}

export interface TeacherInsight {
  id: string;
  type: "struggle" | "improvement" | "pattern" | "suggestion";
  title: string;
  description: string;
  studentIds: string[];
  severity: "info" | "attention" | "action";
  timestamp: string;
}

export interface ParentSummary {
  childId: string;
  childName: string;
  weekSummary: string;
  completedTasks: number;
  studyMinutes: number;
  strengths: string[];
  supportAreas: string[];
  teacherNotes: TeacherNote[];
  suggestedActions: string[];
}

export interface TeacherNote {
  id: string;
  date: string;
  content: string;
  type: "positive" | "suggestion" | "info";
}

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

// Adaptive mode descriptions for UI
export const ADAPTIVE_MODE_INFO: Record<
  AdaptiveMode,
  { label: string; description: string; icon: string }
> = {
  standard: {
    label: "Standart",
    description: "Tam deneyim, tüm özellikler aktif.",
    icon: "Layout",
  },
  focus: {
    label: "Odak",
    description:
      "Bu görünüm, dikkatini tek göreve toplamana yardımcı olmak için sadeleştirildi.",
    icon: "Target",
  },
  "reading-ease": {
    label: "Kolay Okuma",
    description:
      "Daha büyük yazı boyutu, artan satır aralığı ve sakin içerik ritmi.",
    icon: "BookOpen",
  },
  "low-stimulation": {
    label: "Düşük Uyaran",
    description:
      "Azaltılmış animasyonlar, yumuşak kontrastlar, daha az görsel öğe.",
    icon: "Moon",
  },
  guided: {
    label: "Rehberli",
    description:
      "İpucu çubuğu daha belirgin, adımlar daha net, ilerleme mesajları daha güçlü.",
    icon: "Compass",
  },
};
