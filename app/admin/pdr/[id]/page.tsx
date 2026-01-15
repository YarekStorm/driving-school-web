"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Save, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getCurrentUser, getPdrTopics, savePdrTopic } from "@/lib/storage"
import type { PdrTopic } from "@/lib/types"

export default function EditPdrPage() {
  const params = useParams()
  const router = useRouter()
  const isNew = params.id === "new"

  const [topic, setTopic] = useState<PdrTopic>({
    id: `pdr_${Date.now()}`,
    title: "",
    description: "",
    content: "",
  })
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "admin") {
      router.push("/auth")
      return
    }

    if (!isNew) {
      const topics = getPdrTopics()
      const found = topics.find((t) => t.id === params.id)
      if (found) {
        setTopic(found)
      }
    }
    setIsLoading(false)
  }, [params.id, isNew, router])

  const handleSave = () => {
    if (!topic.title || !topic.description || !topic.content) {
      alert("Заповніть всі поля")
      return
    }

    savePdrTopic(topic)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)

    if (isNew) {
      router.push("/admin/pdr")
    }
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
            { label: "ПДР", href: "/admin/pdr" },
            { label: isNew ? "Нова тема" : "Редагування" },
          ]}
        />

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">{isNew ? "Нова тема ПДР" : "Редагувати тему"}</h1>
          <Button variant="outline" onClick={() => router.push("/admin/pdr")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Button>
        </div>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Деталі теми</CardTitle>
            <CardDescription>Заповніть всі поля для збереження теми</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Назва теми</Label>
              <Input
                id="title"
                value={topic.title}
                onChange={(e) => setTopic({ ...topic, title: e.target.value })}
                placeholder="Наприклад: Дорожні знаки"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Короткий опис</Label>
              <Input
                id="description"
                value={topic.description}
                onChange={(e) => setTopic({ ...topic, description: e.target.value })}
                placeholder="Опис теми для відображення в списку"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Вміст (HTML)</Label>
              <Textarea
                id="content"
                value={topic.content}
                onChange={(e) => setTopic({ ...topic, content: e.target.value })}
                placeholder="<h2>Заголовок</h2><p>Текст статті...</p>"
                rows={12}
                className="font-mono text-sm"
              />
            </div>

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
