"use client"

import { useState, useEffect } from "react"
import { Flag, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Question } from "@/lib/types"

interface QuestionCardProps {
  question: Question
  questionNumber?: number
  totalQuestions?: number
  selectedAnswer?: number | null
  onAnswerSelect?: (answerIndex: number) => void
  showResult?: boolean
  isFlagged?: boolean
  onToggleFlag?: () => void
  showFlagButton?: boolean
  compact?: boolean
  userAnswer?: number
  showExplanation?: boolean
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  showResult = false,
  isFlagged = false,
  onToggleFlag,
  showFlagButton = false,
  compact = false,
  userAnswer,
  showExplanation = false,
}: QuestionCardProps) {
  const [localSelected, setLocalSelected] = useState<number | null>(selectedAnswer ?? null)

  useEffect(() => {
    setLocalSelected(selectedAnswer ?? null)
  }, [selectedAnswer])

  const handleSelect = (index: number) => {
    if (showResult) return
    setLocalSelected(index)
    onAnswerSelect?.(index)
  }

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      return localSelected === index
        ? "border-primary bg-primary/10 ring-2 ring-primary"
        : "border-border hover:border-primary/50 hover:bg-muted"
    }

    const answerToCheck = userAnswer ?? localSelected
    if (index === question.correctAnswer) {
      return "border-green-500 bg-green-50 text-green-900"
    }
    if (answerToCheck === index && index !== question.correctAnswer) {
      return "border-red-500 bg-red-50 text-red-900"
    }
    return "border-border opacity-50"
  }

  if (compact) {
    return (
      <Card className="border-border">
        <CardContent className="p-4">
          <div className="mb-3 flex items-start justify-between gap-2">
            <p className="font-medium text-foreground">{question.text}</p>
            {showResult && (
              <span
                className={`flex-shrink-0 rounded-full p-1 ${
                  (userAnswer ?? localSelected) === question.correctAnswer
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {(userAnswer ?? localSelected) === question.correctAnswer ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
              </span>
            )}
          </div>
          {question.imageUrl && (
            <div className="mb-3">
              <img
                src={question.imageUrl || "/placeholder.svg"}
                alt="Зображення до питання"
                className="max-h-32 rounded-lg object-contain"
              />
            </div>
          )}
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <div key={index} className={`rounded-md border p-2 text-sm transition-colors ${getOptionStyle(index)}`}>
                <div className="flex items-center gap-2">
                  {showResult && index === question.correctAnswer && (
                    <Check className="h-4 w-4 flex-shrink-0 text-green-600" />
                  )}
                  {showResult && (userAnswer ?? localSelected) === index && index !== question.correctAnswer && (
                    <X className="h-4 w-4 flex-shrink-0 text-red-600" />
                  )}
                  <span>{option}</span>
                </div>
              </div>
            ))}
          </div>
          {showExplanation && question.explanation && (
            <div className="mt-3 rounded-md bg-muted p-3 text-sm text-muted-foreground">
              <strong>Пояснення:</strong> {question.explanation}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {questionNumber && totalQuestions && (
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Питання {questionNumber}/{totalQuestions}
              </span>
            )}
            <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">{question.topic}</span>
          </div>
          {showFlagButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleFlag}
              className={isFlagged ? "text-amber-500" : "text-muted-foreground"}
            >
              <Flag className="h-4 w-4" fill={isFlagged ? "currentColor" : "none"} />
            </Button>
          )}
        </div>
        <CardTitle className="mt-4 text-lg font-semibold leading-relaxed text-foreground">{question.text}</CardTitle>
      </CardHeader>
      <CardContent>
        {question.imageUrl && (
          <div className="mb-4 overflow-hidden rounded-lg border border-border">
            <img
              src={question.imageUrl || "/placeholder.svg"}
              alt="Зображення до питання"
              className="max-h-64 w-full object-contain"
            />
          </div>
        )}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={showResult}
              className={`w-full rounded-lg border p-4 text-left transition-all ${getOptionStyle(index)}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm">{option}</span>
                {showResult && index === question.correctAnswer && (
                  <Check className="ml-auto h-5 w-5 flex-shrink-0 text-green-600" />
                )}
                {showResult && (userAnswer ?? localSelected) === index && index !== question.correctAnswer && (
                  <X className="ml-auto h-5 w-5 flex-shrink-0 text-red-600" />
                )}
              </div>
            </button>
          ))}
        </div>
        {showExplanation && question.explanation && (
          <div className="mt-4 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
            <strong>Пояснення:</strong> {question.explanation}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
