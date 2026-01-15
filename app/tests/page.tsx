"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Play, Clock, BookOpen, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Breadcrumbs } from "@/components/breadcrumbs"

type TestType = "training" | "exam"

export default function TestsPage() {
  const router = useRouter()
  const [category, setCategory] = useState<"A" | "B" | "C">("B")
  const [mode, setMode] = useState<TestType>("training")

  const handleStart = () => {
    router.push(`/quiz?category=${category}&mode=${mode}`)
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Тести" }]} />

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Тестування з ПДР</h1>
          <p className="text-muted-foreground">Оберіть категорію та режим тестування для початку</p>
        </div>

        <div className="space-y-6">
          {/* Category Selection */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Категорія посвідчення</CardTitle>
              <CardDescription>Оберіть категорію для тестування</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={category}
                onValueChange={(v) => setCategory(v as "A" | "B" | "C")}
                className="grid grid-cols-3 gap-4"
              >
                {[
                  { value: "A", label: "Категорія A", desc: "Мотоцикли" },
                  { value: "B", label: "Категорія B", desc: "Легкові авто" },
                  { value: "C", label: "Категорія C", desc: "Вантажівки" },
                ].map((cat) => (
                  <Label
                    key={cat.value}
                    htmlFor={cat.value}
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border p-4 transition-colors ${
                      category === cat.value
                        ? "border-primary bg-primary/5 ring-2 ring-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem value={cat.value} id={cat.value} className="sr-only" />
                    <span className="text-2xl font-bold text-foreground">{cat.value}</span>
                    <span className="text-xs text-muted-foreground">{cat.desc}</span>
                  </Label>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Test Type Selection */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">Тип тесту</CardTitle>
              <CardDescription>Оберіть тип тестування</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={mode}
                onValueChange={(v) => setMode(v as TestType)}
                className="grid gap-4 md:grid-cols-2"
              >
                <Label
                  htmlFor="training"
                  className={`flex cursor-pointer gap-4 rounded-lg border p-4 transition-colors ${
                    mode === "training"
                      ? "border-primary bg-primary/5 ring-2 ring-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="training" id="training" className="sr-only" />
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                    <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Тренувальний тест</p>
                    <p className="text-sm text-muted-foreground">
                      Без обмеження часу. 20 питань. Ідеально для вивчення.
                    </p>
                  </div>
                </Label>
                <Label
                  htmlFor="exam"
                  className={`flex cursor-pointer gap-4 rounded-lg border p-4 transition-colors ${
                    mode === "exam"
                      ? "border-primary bg-primary/5 ring-2 ring-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="exam" id="exam" className="sr-only" />
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900">
                    <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Екзаменаційний тест</p>
                    <p className="text-sm text-muted-foreground">20 хвилин на 20 питань. Мінімум 18 для здачі.</p>
                  </div>
                </Label>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Info Box */}
          <div className="flex gap-3 rounded-lg border border-border bg-muted/50 p-4">
            <AlertCircle className="h-5 w-5 flex-shrink-0 text-primary" />
            <div className="text-sm text-muted-foreground">
              <p className="mb-1 font-medium text-foreground">Інформація про тестування</p>
              <ul className="list-inside list-disc space-y-1">
                <li>Кожен тест містить рівно 20 випадкових питань</li>
                <li>Питання та варіанти відповідей перемішуються</li>
                <li>У режимі &quot;Екзамен&quot; є обмеження часу - 20 хвилин</li>
                <li>Для здачі екзамену потрібно 18+ правильних відповідей</li>
              </ul>
            </div>
          </div>

          {/* Start Button */}
          <Button onClick={handleStart} size="lg" className="w-full gap-2">
            <Play className="h-5 w-5" />
            Почати тест
          </Button>
        </div>
      </div>
    </div>
  )
}
