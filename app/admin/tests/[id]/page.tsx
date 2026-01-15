"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Save, ArrowLeft, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getCurrentUser, getQuestions, saveQuestion } from "@/lib/storage"
import type { Question } from "@/lib/types"

export default function EditQuestionPage() {
  const params = useParams()
  const router = useRouter()
  const isNew = params.id === "new"

  const [question, setQuestion] = useState<Question>({
    id: `q_${Date.now()}`,
    category: "B",
    topic: "",
    text: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    imageUrl: "",
    explanation: "",
  })
  const [hasImage, setHasImage] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "admin") {
      router.push("/auth")
      return
    }

    if (!isNew) {
      const questions = getQuestions()
      const found = questions.find((q) => q.id === params.id)
      if (found) {
        setQuestion(found)
        setHasImage(!!found.imageUrl)
      }
    }
    setIsLoading(false)
  }, [params.id, isNew, router])

  const handleSave = () => {
    if (!question.text || !question.topic || question.options.some((o) => !o)) {
      alert("Заповніть всі обов'язкові поля")
      return
    }

    const questionToSave = {
      ...question,
      imageUrl: hasImage ? question.imageUrl : undefined,
    }
    saveQuestion(questionToSave)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)

    if (isNew) {
      router.push("/admin/tests")
    }
  }

  const updateOption = (index: number, value: string) => {
    const newOptions = [...question.options]
    newOptions[index] = value
    setQuestion({ ...question, options: newOptions })
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Адмін панель", href: "/admin" },
            { label: "Тести", href: "/admin/tests" },
            { label: isNew ? "Нове питання" : "Редагування" },
          ]}
        />

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">{isNew ? "Нове питання" : "Редагувати питання"}</h1>
          <Button variant="outline" onClick={() => router.push("/admin/tests")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Button>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Деталі питання</CardTitle>
            <CardDescription>Заповніть всі поля для збереження питання</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category */}
            <div className="space-y-2">
              <Label>Категорія</Label>
              <RadioGroup
                value={question.category}
                onValueChange={(v) => setQuestion({ ...question, category: v as "A" | "B" | "C" })}
                className="flex gap-4"
              >
                {["A", "B", "C"].map((cat) => (
                  <Label
                    key={cat}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 ${
                      question.category === cat ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <RadioGroupItem value={cat} />
                    <span>Категорія {cat}</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {/* Topic */}
            <div className="space-y-2">
              <Label htmlFor="topic">Тема</Label>
              <Input
                id="topic"
                value={question.topic}
                onChange={(e) => setQuestion({ ...question, topic: e.target.value })}
                placeholder="Наприклад: Дорожні знаки"
              />
            </div>

            {/* Question Text */}
            <div className="space-y-2">
              <Label htmlFor="text">Текст питання</Label>
              <Textarea
                id="text"
                value={question.text}
                onChange={(e) => setQuestion({ ...question, text: e.target.value })}
                placeholder="Введіть текст питання"
                rows={3}
              />
            </div>

            {/* Answer Options */}
            <div className="space-y-4">
              <Label>Варіанти відповідей</Label>
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <Input
                    value={option}
                    onChange={(e) => updateOption(index, e.target.value)}
                    placeholder={`Варіант ${index + 1}`}
                    className="flex-1"
                  />
                  <Label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={question.correctAnswer === index}
                      onChange={() => setQuestion({ ...question, correctAnswer: index })}
                      className="h-4 w-4"
                    />
                    <span className="text-sm text-muted-foreground">Правильна</span>
                  </Label>
                </div>
              ))}
            </div>

            {/* Image Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="flex items-center gap-3">
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Додати зображення?</p>
                  <p className="text-sm text-muted-foreground">
                    {hasImage ? "Зображення буде показано" : "Без зображення"}
                  </p>
                </div>
              </div>
              <Switch checked={hasImage} onCheckedChange={setHasImage} />
            </div>

            {hasImage && (
              <div className="space-y-2">
                <Label htmlFor="imageUrl">URL зображення</Label>
                <Input
                  id="imageUrl"
                  value={question.imageUrl || ""}
                  onChange={(e) => setQuestion({ ...question, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
                {question.imageUrl && (
                  <div className="mt-2 overflow-hidden rounded-lg border border-border">
                    <img
                      src={question.imageUrl || "/placeholder.svg"}
                      alt="Preview"
                      className="max-h-48 w-full object-contain"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Explanation */}
            <div className="space-y-2">
              <Label htmlFor="explanation">Пояснення (необов'язково)</Label>
              <Textarea
                id="explanation"
                value={question.explanation || ""}
                onChange={(e) => setQuestion({ ...question, explanation: e.target.value })}
                placeholder="Поясніть правильну відповідь"
                rows={2}
              />
            </div>

            {/* Save Button */}
            <div className="flex items-center gap-4">
              <Button onClick={handleSave} className="gap-2">
                <Save className="h-4 w-4" />
                Зберегти
              </Button>
              {isSaved && <span className="text-sm text-green-600">Збережено!</span>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
