export type UserRole = 'ADMIN' | 'RECRUITER' | 'CANDIDATE';
export type ChallengeDifficulty = 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';
export type SubmissionStatus = 'PENDING' | 'PROCESSING' | 'ACCEPTED' | 'WRONG_ANSWER' | 'TIME_LIMIT_EXCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'RUNTIME_ERROR' | 'COMPILATION_ERROR' | 'OUTPUT_LIMIT_EXCEEDED';
export type ContestStatus = 'UPCOMING' | 'ACTIVE' | 'COMPLETED';
export type InterviewStatus = 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type AssessmentStatus = 'DRAFT' | 'PUBLISHED' | 'COMPLETED' | 'EXPIRED';

export interface User {
  id: string; email: string; name: string; username: string; role: UserRole;
  avatarUrl?: string | null; title?: string | null; company?: string | null;
  location?: string | null; bio?: string | null; githubUrl?: string | null;
  linkedinUrl?: string | null; website?: string | null; emailVerified: boolean;
  isActive: boolean; createdAt: string; updatedAt: string;
}

export interface Challenge {
  id: string; title: string; slug: string; description: string;
  difficulty: ChallengeDifficulty; category: string; tags: string[];
  points: number; timeLimit: number; memoryLimit: number;
  isPublished: boolean; boilerplateCode?: any; solutionCode?: string | null;
  solutionLanguage?: string | null; totalSubmissions: number;
  acceptedSubmissions: number; createdById: string; createdAt: string;
  updatedAt: string; testCases?: TestCase[];
}

export interface TestCase {
  id: string; challengeId: string; input: string; expectedOutput: string;
  isSample: boolean; explanation?: string | null; order: number;
}

export interface Submission {
  id: string; userId: string; challengeId: string; contestId?: string | null;
  language: string; code: string; status: SubmissionStatus;
  stdout?: string | null; stderr?: string | null; time?: number | null;
  memory?: number | null; testCasesPassed: number; totalTestCases: number;
  judge0Token?: string | null; plagiarismScore?: number | null;
  isOptimal: boolean; createdAt: string; completedAt?: string | null;
  user?: { name: string; username: string };
  challenge?: { title: string; slug: string };
}

export interface Contest {
  id: string; title: string; slug: string; description: string;
  rules?: string | null; startTime: string; endTime: string;
  duration: number; status: ContestStatus; isPublic: boolean;
  entryFee: number; maxParticipants?: number | null;
  createdById: string; createdAt: string; updatedAt: string;
  challenges?: ContestChallenge[];
  participants?: ContestParticipant[];
  _count?: { participants: number; challenges: number };
}

export interface ContestChallenge {
  id: string; contestId: string; challengeId: string; points: number; order: number;
  challenge?: Challenge;
}

export interface ContestParticipant {
  id: string; userId: string; contestId: string; score: number;
  rank?: number | null; startedAt: string; completedAt?: string | null;
  totalTime?: number | null; user?: User;
}

export interface MCQAssessment {
  id: string; title: string; description?: string | null; timeLimit: number;
  passingScore: number; status: AssessmentStatus; createdById: string;
  createdAt: string; updatedAt: string; expiresAt?: string | null;
  questions?: MCQQuestion[]; _count?: { questions: number; attempts: number };
}

export interface MCQQuestion {
  id: string; assessmentId: string; questionText: string;
  options: string[]; correctAnswer: string; points: number; order: number;
}

export interface Interview {
  id: string; title: string; description?: string | null;
  recruiterId: string; candidateId: string; scheduledAt: string;
  duration: number; status: InterviewStatus; meetLink?: string | null;
  feedback?: string | null; rating?: number | null;
  rescheduleCount: number; createdAt: string; updatedAt: string;
  recruiter?: User; candidate?: User;
}

export interface Resume {
  id: string; userId: string; fileUrl: string; fileName: string;
  fileSize: number; mimeType: string; parsedData?: any; isActive: boolean;
  createdAt: string; updatedAt: string;
}

export interface LeaderboardEntry {
  rank: number; userId: string; username: string; name: string;
  avatarUrl?: string | null; score: number; problemsSolved: number;
  totalTime?: number | null; submissions: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean; data?: T; error?: string; message?: string;
  pagination?: { page: number; limit: number; total: number; totalPages: number };
}
