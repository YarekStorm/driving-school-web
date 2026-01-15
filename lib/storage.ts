import type { Question, PdrTopic, User, TestAttempt, Enrollment, Instructor, ScheduleItem, QuizState } from "./types"
import { initialQuestions, initialPdrTopics, initialInstructors, initialSchedule } from "./initial-data"

const QUESTIONS_KEY = "autoschool_questions"
const PDR_TOPICS_KEY = "autoschool_pdr_topics"
const USERS_KEY = "autoschool_users"
const CURRENT_USER_KEY = "autoschool_current_user"
const TEST_ATTEMPTS_KEY = "autoschool_test_attempts"
const ENROLLMENTS_KEY = "autoschool_enrollments"
const INSTRUCTORS_KEY = "autoschool_instructors"
const SCHEDULE_KEY = "autoschool_schedule"
const QUIZ_STATE_KEY = "autoschool_quiz_state"

// Initialize data if not exists
function initializeData() {
  if (typeof window === "undefined") return

  if (!localStorage.getItem(QUESTIONS_KEY)) {
    localStorage.setItem(QUESTIONS_KEY, JSON.stringify(initialQuestions))
  }
  if (!localStorage.getItem(PDR_TOPICS_KEY)) {
    localStorage.setItem(PDR_TOPICS_KEY, JSON.stringify(initialPdrTopics))
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]))
  }
  if (!localStorage.getItem(TEST_ATTEMPTS_KEY)) {
    localStorage.setItem(TEST_ATTEMPTS_KEY, JSON.stringify([]))
  }
  if (!localStorage.getItem(ENROLLMENTS_KEY)) {
    localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify([]))
  }
  if (!localStorage.getItem(INSTRUCTORS_KEY)) {
    localStorage.setItem(INSTRUCTORS_KEY, JSON.stringify(initialInstructors))
  }
  if (!localStorage.getItem(SCHEDULE_KEY)) {
    localStorage.setItem(SCHEDULE_KEY, JSON.stringify(initialSchedule))
  }
}

// Questions
export function getQuestions(): Question[] {
  if (typeof window === "undefined") return initialQuestions
  initializeData()
  const data = localStorage.getItem(QUESTIONS_KEY)
  return data ? JSON.parse(data) : initialQuestions
}

export function saveQuestion(question: Question): void {
  const questions = getQuestions()
  const index = questions.findIndex((q) => q.id === question.id)
  if (index >= 0) {
    questions[index] = question
  } else {
    questions.push(question)
  }
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions))
}

export function deleteQuestion(id: string): void {
  const questions = getQuestions().filter((q) => q.id !== id)
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions))
}

// PDR Topics
export function getPdrTopics(): PdrTopic[] {
  if (typeof window === "undefined") return initialPdrTopics
  initializeData()
  const data = localStorage.getItem(PDR_TOPICS_KEY)
  return data ? JSON.parse(data) : initialPdrTopics
}

export function savePdrTopic(topic: PdrTopic): void {
  const topics = getPdrTopics()
  const index = topics.findIndex((t) => t.id === topic.id)
  if (index >= 0) {
    topics[index] = topic
  } else {
    topics.push(topic)
  }
  localStorage.setItem(PDR_TOPICS_KEY, JSON.stringify(topics))
}

export function deletePdrTopic(id: string): void {
  const topics = getPdrTopics().filter((t) => t.id !== id)
  localStorage.setItem(PDR_TOPICS_KEY, JSON.stringify(topics))
}

// Users
export function getUsers(): User[] {
  if (typeof window === "undefined") return []
  initializeData()
  const data = localStorage.getItem(USERS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveUser(user: User): void {
  const users = getUsers()
  const index = users.findIndex((u) => u.id === user.id)
  if (index >= 0) {
    users[index] = user
  } else {
    users.push(user)
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(CURRENT_USER_KEY)
  return data ? JSON.parse(data) : null
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

export function loginUser(email: string, password: string): User | null {
  // Admin check - hardcoded admin credentials
  if (email === "admin007" && password === "76543210") {
    const admin: User = {
      id: "admin",
      email: "admin007",
      password: "76543210",
      name: "Адміністратор",
      role: "admin",
    }
    setCurrentUser(admin)
    return admin
  }

  // Check against registered users with password validation
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)
  if (user) {
    setCurrentUser(user)
    return user
  }
  return null
}

export function registerUser(email: string, password: string, name: string): { success: boolean; error?: string } {
  const users = getUsers()

  // Check if user already exists
  if (users.find((u) => u.email === email)) {
    return { success: false, error: "Користувач з таким email вже існує" }
  }

  const newUser: User = {
    id: `user_${Date.now()}`,
    email,
    password, // Store password for localStorage-based auth
    name,
    role: "user",
  }
  saveUser(newUser)

  // Do NOT auto-login - user must go to login page
  return { success: true }
}

export function logoutUser(): void {
  setCurrentUser(null)
}

// Test Attempts
export function getTestAttempts(): TestAttempt[] {
  if (typeof window === "undefined") return []
  initializeData()
  const data = localStorage.getItem(TEST_ATTEMPTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveTestAttempt(attempt: TestAttempt): void {
  const attempts = getTestAttempts()
  attempts.unshift(attempt)
  localStorage.setItem(TEST_ATTEMPTS_KEY, JSON.stringify(attempts.slice(0, 100)))
}

export function getUserAttempts(userId: string): TestAttempt[] {
  return getTestAttempts().filter((a) => a.userId === userId)
}

export function getEnrollments(): Enrollment[] {
  if (typeof window === "undefined") return []
  initializeData()
  const data = localStorage.getItem(ENROLLMENTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveEnrollment(enrollment: Enrollment): void {
  const enrollments = getEnrollments()
  const index = enrollments.findIndex((e) => e.id === enrollment.id)
  if (index >= 0) {
    enrollments[index] = enrollment
  } else {
    enrollments.push(enrollment)
  }
  localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(enrollments))
}

export function getEnrollmentByEmail(email: string): Enrollment | null {
  const enrollments = getEnrollments()
  return enrollments.find((e) => e.email === email) || null
}

export function getInstructors(): Instructor[] {
  if (typeof window === "undefined") return initialInstructors
  initializeData()
  const data = localStorage.getItem(INSTRUCTORS_KEY)
  return data ? JSON.parse(data) : initialInstructors
}

export function getSchedule(): ScheduleItem[] {
  if (typeof window === "undefined") return initialSchedule
  initializeData()
  const data = localStorage.getItem(SCHEDULE_KEY)
  return data ? JSON.parse(data) : initialSchedule
}

export function saveQuizState(state: QuizState): void {
  if (typeof window === "undefined") return
  localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(state))
}

export function getQuizState(): QuizState | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(QUIZ_STATE_KEY)
  return data ? JSON.parse(data) : null
}

export function clearQuizState(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(QUIZ_STATE_KEY)
}
