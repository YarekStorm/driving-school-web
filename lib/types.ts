export interface Question {
  id: string
  category: "A" | "B" | "C"
  topic: string
  text: string
  options: string[]
  correctAnswer: number
  imageUrl?: string
  explanation?: string
}

export interface PdrTopic {
  id: string
  title: string
  description: string
  content: string
}

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: "user" | "admin"
}

export interface Enrollment {
  id: string
  fullName: string
  phone: string
  email: string
  selectedCourse: "A" | "B" | "C"
  enrollmentDate: string
  testResults: {
    attemptId: string
    score: number
    total: number
    passed: boolean
    date: string
  }[]
}

export interface Instructor {
  id: string
  name: string
  photo: string
  experience: number
  categories: ("A" | "B" | "C")[]
  description: string
  rating: number
}

export interface ScheduleItem {
  id: string
  day: string
  time: string
  category: "A" | "B" | "C"
  type: "theory" | "practice"
  instructor: string
}

export interface QuizState {
  category: "A" | "B" | "C"
  mode: "training" | "exam"
  questions: Question[]
  currentIndex: number
  answers: Record<string, number>
  flaggedQuestions: string[]
  timeLeft: number
  startTime: number
}

export interface TestAttempt {
  id: string
  userId: string
  userName: string
  category: "A" | "B" | "C"
  mode: "training" | "exam"
  score: number
  total: number
  passed: boolean
  date: string
  flaggedQuestions: string[]
  mistakes: {
    questionId: string
    questionText: string
    userAnswer: number
    correctAnswer: number
    explanation?: string
  }[]
}
