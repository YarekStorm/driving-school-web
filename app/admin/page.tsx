"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FileText, BookOpen, Users, TrendingUp, Award, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getCurrentUser, getTestAttempts } from "@/lib/storage"
import type { TestAttempt } from "@/lib/types"

export default function AdminDashboard() {
  const router = useRouter()
  const [attempts, setAttempts] = useState<TestAttempt[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = getCurrentUser()
    if (!user || user.role !== "admin") {
      router.push("/auth")
      return
    }
    setAttempts(getTestAttempts())
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження...</p>
      </div>
    )
  }

  const totalAttempts = attempts.length
  const avgScore =
    totalAttempts > 0 ? Math.round(attempts.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / totalAttempts) : 0
  const bestScore = totalAttempts > 0 ? Math.max(...attempts.map((a) => Math.round((a.score / a.total) * 100))) : 0

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Адмін панель" }]} />

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Панель адміністратора</h1>
            <p className="text-muted-foreground">Управління контентом та перегляд статистики</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <Link href="/admin/tests">
            <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Управління тестами</h3>
                  <p className="text-sm text-muted-foreground">Додавайте, редагуйте та видаляйте питання</p>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/admin/pdr">
            <Card className="cursor-pointer border-border transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Управління ПДР</h3>
                  <p className="text-sm text-muted-foreground">Додавайте та редагуйте теми ПДР</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card className="border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Спроб тестів</p>
                <p className="text-2xl font-bold text-foreground">{totalAttempts}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                <TrendingUp className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Середній бал</p>
                <p className="text-2xl font-bold text-foreground">{avgScore}%</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Кращий результат</p>
                <p className="text-2xl font-bold text-foreground">{bestScore}%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Attempts */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Останні спроби тестів</CardTitle>
            <CardDescription>10 останніх тестувань користувачів</CardDescription>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">Поки немає жодних спроб</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Користувач</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Дата</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Категорія</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Режим</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Результат</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attempts.slice(0, 10).map((attempt) => (
                      <tr key={attempt.id} className="border-b border-border">
                        <td className="px-4 py-3 text-sm font-medium text-foreground">{attempt.userName}</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {new Date(attempt.date).toLocaleDateString("uk-UA")}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className="rounded-full bg-muted px-2 py-1 text-foreground">{attempt.category}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {attempt.mode === "exam" ? "Екзамен" : "Тренування"}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-foreground">
                          {attempt.score}/{attempt.total}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {attempt.passed ? (
                            <span className="inline-flex items-center gap-1 text-green-600">
                              <CheckCircle className="h-4 w-4" />
                              Здано
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-600">
                              <XCircle className="h-4 w-4" />
                              Не здано
                            </span>
                          )}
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
