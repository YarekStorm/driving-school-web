"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { CheckCircle, XCircle, RotateCcw, User, Flag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { QuestionCard } from "@/components/question-card"
import { getQuestions } from "@/lib/storage"
import type { TestAttempt, Question } from "@/lib/types"

function ResultContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [result, setResult] = useState<TestAttempt | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])

  useEffect(() => {
    const data = searchParams.get("data")
    if (data) {
      try {
        const parsed = JSON.parse(decodeURIComponent(data))
        setResult(parsed)
        setQuestions(getQuestions())
      } catch {
        router.push("/tests")
      }
    }
  }, [searchParams, router])

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження результатів...</p>
      </div>
    )
  }

  const percentage = Math.round((result.score / result.total) * 100)
  const isPassed = result.passed

  const flaggedQuestionsList = result.flaggedQuestions
    .map((id) => questions.find((q) => q.id === id))
    .filter(Boolean) as Question[]

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Тести", href: "/tests" }, { label: "Результат" }]} />

        {/* Result Summary */}
        <Card className={`mb-8 border-2 ${isPassed ? "border-green-500" : "border-red-500"}`}>
          <CardContent className="py-8 text-center">
            <div
              className={`mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full ${
                isPassed ? "bg-green-100" : "bg-red-100"
              }`}
            >
              {isPassed ? (
                <CheckCircle className="h-10 w-10 text-green-600" />
              ) : (
                <XCircle className="h-10 w-10 text-red-600" />
              )}
            </div>
            <h1 className="mb-2 text-3xl font-bold text-foreground">
              Результат: {result.score}/{result.total}
            </h1>
            <p className="mb-4 text-lg text-muted-foreground">{percentage}% правильних відповідей</p>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                isPassed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}
            >
              {isPassed ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Іспит складено
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" />
                  Іспит не складено
                </>
              )}
            </span>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mb-8 flex flex-wrap gap-4">
          <Link href={`/quiz?category=${result.category}&mode=${result.mode}`}>
            <Button className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Пройти ще раз
            </Button>
          </Link>
          <Link href="/profile">
            <Button variant="outline" className="gap-2 bg-transparent">
              <User className="h-4 w-4" />
              Профіль
            </Button>
          </Link>
        </div>

        {/* Mistakes */}
        {result.mistakes.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Помилки ({result.mistakes.length})</h2>
            <div className="space-y-4">
              {result.mistakes.map((mistake, index) => {
                const question = questions.find((q) => q.id === mistake.questionId)
                if (!question) return null

                return (
                  <QuestionCard
                    key={index}
                    question={question}
                    showResult
                    userAnswer={mistake.userAnswer}
                    showExplanation
                    compact
                  />
                )
              })}
            </div>
          </div>
        )}

        {/* Flagged Questions */}
        {flaggedQuestionsList.length > 0 && (
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-foreground">
              <Flag className="h-5 w-5 text-amber-500" />
              Позначені питання ({flaggedQuestionsList.length})
            </h2>
            <div className="space-y-4">
              {flaggedQuestionsList.map((question) => {
                const mistake = result.mistakes.find((m) => m.questionId === question.id)
                return (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    showResult
                    userAnswer={mistake?.userAnswer}
                    showExplanation
                    compact
                  />
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-muted-foreground">Завантаження...</p>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  )
}
