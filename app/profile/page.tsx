"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { User, Award, Target, TrendingUp, LogIn, Calendar, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getCurrentUser, getUserAttempts } from "@/lib/storage"
import type { User as UserType, TestAttempt } from "@/lib/types"

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserType | null>(null)
  const [attempts, setAttempts] = useState<TestAttempt[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const currentUser = getCurrentUser()
    setUser(currentUser)
    if (currentUser) {
      setAttempts(getUserAttempts(currentUser.id))
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Завантаження...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Alert>
            <LogIn className="h-4 w-4" />
            <AlertTitle>Ви не авторизовані</AlertTitle>
            <AlertDescription>Для перегляду профілю та статистики, будь ласка, увійдіть в систему.</AlertDescription>
          </Alert>
          <div className="mt-4">
            <Link href="/auth">
              <Button className="gap-2">
                <LogIn className="h-4 w-4" />
                Увійти
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const totalTests = attempts.length
  const avgScore =
    totalTests > 0 ? Math.round(attempts.reduce((sum, a) => sum + (a.score / a.total) * 100, 0) / totalTests) : 0
  const bestScore = totalTests > 0 ? Math.max(...attempts.map((a) => Math.round((a.score / a.total) * 100))) : 0

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Профіль" }]} />

        {/* User Info Card */}
        <Card className="mb-8 border-border">
          <CardContent className="flex items-center gap-6 p-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
              {user.role === "admin" && (
                <span className="mt-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Адміністратор
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card className="border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Пройдено тестів</p>
                <p className="text-2xl font-bold text-foreground">{totalTests}</p>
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
            <CardTitle className="text-foreground">Останні спроби</CardTitle>
            <CardDescription>Історія ваших тестувань</CardDescription>
          </CardHeader>
          <CardContent>
            {attempts.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-muted-foreground">Ви ще не проходили тестів</p>
                <Link href="/tests" className="mt-4 inline-block">
                  <Button>Пройти тест</Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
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
                        <td className="px-4 py-3 text-sm text-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            {new Date(attempt.date).toLocaleDateString("uk-UA")}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span className="rounded-full bg-muted px-2 py-1 text-foreground">{attempt.category}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground">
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
