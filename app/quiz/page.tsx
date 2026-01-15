"use client"

import { useState, useEffect, useCallback, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Clock, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { QuestionCard } from "@/components/question-card"
import {
  getQuestions,
  getCurrentUser,
  saveTestAttempt,
  saveQuizState,
  getQuizState,
  clearQuizState,
} from "@/lib/storage"
import { fisherYatesShuffle, shuffleQuestionOptions } from "@/lib/utils/shuffle"
import type { Question, TestAttempt, QuizState } from "@/lib/types"

const QUESTIONS_PER_TEST = 20
const EXAM_TIME_SECONDS = 20 * 60 // 20 minutes
const PASS_THRESHOLD = 18

function QuizContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const category = (searchParams.get("category") as "A" | "B" | "C") || "B"
  const mode = (searchParams.get("mode") as "training" | "exam") || "training"

  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set())
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME_SECONDS)
  const [isFinished, setIsFinished] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showResumePrompt, setShowResumePrompt] = useState(false)
  const [savedState, setSavedState] = useState<QuizState | null>(null)

  useEffect(() => {
    const saved = getQuizState()
    if (saved && saved.category === category && saved.mode === mode) {
      setSavedState(saved)
      setShowResumePrompt(true)
    } else {
      initializeNewQuiz()
    }
    setIsLoading(false)
  }, [category, mode])

  const initializeNewQuiz = useCallback(() => {
    const allQuestions = getQuestions()

    // Get questions for selected category, or all questions if not enough
    let categoryQuestions = allQuestions.filter((q) => q.category === category)

    // If not enough questions in category, use all questions
    if (categoryQuestions.length < QUESTIONS_PER_TEST) {
      categoryQuestions = allQuestions
    }

    // Fisher-Yates shuffle for questions
    const shuffledQuestions = fisherYatesShuffle(categoryQuestions).slice(0, QUESTIONS_PER_TEST)

    // Shuffle options for each question
    const questionsWithShuffledOptions = shuffledQuestions.map((q) => {
      const { options, correctAnswer } = shuffleQuestionOptions(q)
      return { ...q, options, correctAnswer }
    })

    setQuestions(questionsWithShuffledOptions)
    setCurrentIndex(0)
    setAnswers({})
    setFlaggedQuestions(new Set())
    setTimeLeft(EXAM_TIME_SECONDS)
    clearQuizState()
  }, [category])

  const resumeQuiz = useCallback(() => {
    if (savedState) {
      setQuestions(savedState.questions)
      setCurrentIndex(savedState.currentIndex)
      setAnswers(savedState.answers)
      setFlaggedQuestions(new Set(savedState.flaggedQuestions))
      // Calculate remaining time based on elapsed time
      const elapsed = Math.floor((Date.now() - savedState.startTime) / 1000)
      const remaining = Math.max(0, savedState.timeLeft - elapsed)
      setTimeLeft(remaining)
    }
    setShowResumePrompt(false)
  }, [savedState])

  const startNewQuiz = useCallback(() => {
    initializeNewQuiz()
    setShowResumePrompt(false)
  }, [initializeNewQuiz])

  // Save quiz state on changes
  useEffect(() => {
    if (questions.length === 0 || isFinished || showResumePrompt) return

    const state: QuizState = {
      category,
      mode,
      questions,
      currentIndex,
      answers,
      flaggedQuestions: Array.from(flaggedQuestions),
      timeLeft,
      startTime: Date.now(),
    }
    saveQuizState(state)
  }, [category, mode, questions, currentIndex, answers, flaggedQuestions, timeLeft, isFinished, showResumePrompt])

  const finishQuiz = useCallback(() => {
    if (isFinished || questions.length === 0) return
    setIsFinished(true)
    clearQuizState()

    const user = getCurrentUser()
    let correctCount = 0
    const mistakes: TestAttempt["mistakes"] = []

    questions.forEach((q) => {
      const userAnswer = answers[q.id]
      if (userAnswer === q.correctAnswer) {
        correctCount++
      } else if (userAnswer !== undefined) {
        mistakes.push({
          questionId: q.id,
          questionText: q.text,
          userAnswer,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
        })
      } else {
        // Unanswered question
        mistakes.push({
          questionId: q.id,
          questionText: q.text,
          userAnswer: -1,
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
        })
      }
    })

    const attempt: TestAttempt = {
      id: `attempt_${Date.now()}`,
      userId: user?.id || "guest",
      userName: user?.name || "Гість",
      category,
      mode,
      score: correctCount,
      total: questions.length,
      passed: correctCount >= PASS_THRESHOLD,
      date: new Date().toISOString(),
      flaggedQuestions: Array.from(flaggedQuestions),
      mistakes,
    }

    saveTestAttempt(attempt)

    const resultData = encodeURIComponent(JSON.stringify(attempt))
    router.push(`/result?data=${resultData}`)
  }, [isFinished, questions, answers, category, mode, flaggedQuestions, router])

  // Timer for exam mode
  useEffect(() => {
    if (mode !== "exam" || isFinished || showResumePrompt) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          finishQuiz()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [mode, isFinished, showResumePrompt, finishQuiz])

  const handleAnswerSelect = (answerIndex: number) => {
    if (questions[currentIndex]) {
      setAnswers((prev) => ({
        ...prev,
        [questions[currentIndex].id]: answerIndex,
      }))
    }
  }

  const toggleFlag = () => {
    const currentId = questions[currentIndex]?.id
    if (!currentId) return

    setFlaggedQuestions((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(currentId)) {
        newSet.delete(currentId)
      } else {
        newSet.add(currentId)
      }
      return newSet
    })
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження питань...</p>
      </div>
    )
  }

  if (showResumePrompt) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900">
              <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Незавершений тест</h2>
              <p className="text-sm text-muted-foreground">Виявлено збережений прогрес</p>
            </div>
          </div>
          <p className="mb-6 text-sm text-muted-foreground">
            У вас є незавершений тест категорії {savedState?.category} (
            {savedState?.mode === "exam" ? "Екзамен" : "Тренування"}). Бажаєте продовжити або почати заново?
          </p>
          <div className="flex gap-3">
            <Button onClick={resumeQuiz} className="flex-1">
              Продовжити
            </Button>
            <Button variant="outline" onClick={startNewQuiz} className="flex-1 bg-transparent">
              Почати заново
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження питань...</p>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100
  const answeredCount = Object.keys(answers).length

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Категорія {category}
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
              {mode === "exam" ? "Екзамен" : "Тренування"}
            </span>
          </div>
          {mode === "exam" && (
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 ${
                timeLeft < 60
                  ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              <Clock className="h-4 w-4" />
              <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Прогрес</span>
            <span className="text-muted-foreground">
              {answeredCount}/{questions.length} відповідей
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentQuestion.id] ?? null}
          onAnswerSelect={handleAnswerSelect}
          showFlagButton
          isFlagged={flaggedQuestions.has(currentQuestion.id)}
          onToggleFlag={toggleFlag}
        />

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Button>

          {currentIndex < questions.length - 1 ? (
            <Button onClick={() => setCurrentIndex((prev) => prev + 1)} className="gap-2">
              Далі
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={finishQuiz} className="gap-2">
              Завершити тест
            </Button>
          )}
        </div>

        {/* Question Navigation Grid */}
        <div className="mt-8">
          <p className="mb-3 text-sm text-muted-foreground">Навігація по питаннях:</p>
          <div className="flex flex-wrap gap-2">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(index)}
                className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  index === currentIndex
                    ? "bg-primary text-primary-foreground"
                    : answers[q.id] !== undefined
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                } ${flaggedQuestions.has(q.id) ? "ring-2 ring-amber-400" : ""}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-muted-foreground">Завантаження...</p>
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  )
}
