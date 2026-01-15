"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Plus, Pencil, Trash2, Search, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getCurrentUser, getQuestions, deleteQuestion } from "@/lib/storage"
import type { Question } from "@/lib/types"

export default function AdminTestsPage() {
  const router = useRouter()
  const [questions, setQuestions] = useState<Question[]>([])
  const [filter, setFilter] = useState<"all" | "A" | "B" | "C">("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "admin") {
      router.push("/auth")
      return
    }
    setQuestions(getQuestions())
    setIsLoading(false)
  }, [router])

  const handleDelete = (id: string) => {
    if (confirm("Ви впевнені, що хочете видалити це питання?")) {
      deleteQuestion(id)
      setQuestions(getQuestions())
    }
  }

  const filteredQuestions = questions.filter((q) => {
    const matchesFilter = filter === "all" || q.category === filter
    const matchesSearch =
      q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.topic.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Адмін панель", href: "/admin" }, { label: "Тести" }]} />

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Управління тестами</h1>
            <p className="text-muted-foreground">Додавайте та редагуйте питання</p>
          </div>
          <Link href="/admin/tests/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Додати питання
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card className="mb-6 border-border">
          <CardContent className="flex flex-wrap items-center gap-4 p-4">
            <div className="flex gap-2">
              {["all", "A", "B", "C"].map((cat) => (
                <Button
                  key={cat}
                  variant={filter === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(cat as typeof filter)}
                >
                  {cat === "all" ? "Всі" : `Категорія ${cat}`}
                </Button>
              ))}
            </div>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Пошук питань..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Questions Table */}
        <Card className="border-border">
          <CardContent className="p-0">
            {filteredQuestions.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">Питання не знайдено</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Категорія</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Тема</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Питання</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Зображення</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Дії</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredQuestions.map((question) => (
                      <tr key={question.id} className="border-b border-border">
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-primary/10 px-2 py-1 text-sm font-medium text-primary">
                            {question.category}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{question.topic}</td>
                        <td className="max-w-md px-4 py-3 text-sm text-foreground">
                          {question.text.length > 60 ? `${question.text.slice(0, 60)}...` : question.text}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {question.imageUrl ? (
                            <span className="flex items-center gap-1 text-green-600">
                              <ImageIcon className="h-4 w-4" />
                              Так
                            </span>
                          ) : (
                            <span className="text-muted-foreground">Ні</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Link href={`/admin/tests/${question.id}`}>
                              <Button variant="ghost" size="sm">
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(question.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
