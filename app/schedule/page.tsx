"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock, User, BookOpen, Car } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getSchedule } from "@/lib/storage"
import type { ScheduleItem } from "@/lib/types"

const days = ["Понеділок", "Вівторок", "Середа", "Четвер", "П'ятниця", "Субота"]

export default function SchedulePage() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [filter, setFilter] = useState<"all" | "A" | "B" | "C">("all")

  useEffect(() => {
    setSchedule(getSchedule())
  }, [])

  const filteredSchedule = filter === "all" ? schedule : schedule.filter((item) => item.category === filter)

  const getScheduleForDay = (day: string) => {
    return filteredSchedule.filter((item) => item.day === day)
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Розклад" }]} />

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Розклад занять</h1>
          <p className="text-muted-foreground">Тижневий розклад теоретичних та практичних занять</p>
        </div>

        {/* Filter buttons */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(["all", "A", "B", "C"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat === "all" ? "Всі категорії" : `Категорія ${cat}`}
            </button>
          ))}
        </div>

        {/* Schedule grid */}
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {days.map((day) => {
            const daySchedule = getScheduleForDay(day)
            return (
              <Card key={day} className="border-border">
                <CardContent className="p-0">
                  <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground">{day}</h3>
                  </div>
                  <div className="divide-y divide-border">
                    {daySchedule.length === 0 ? (
                      <p className="px-4 py-6 text-center text-sm text-muted-foreground">Немає занять</p>
                    ) : (
                      daySchedule.map((item) => (
                        <div key={item.id} className="flex items-start gap-3 px-4 py-3">
                          <div
                            className={`mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${
                              item.type === "theory" ? "bg-blue-100 dark:bg-blue-900" : "bg-green-100 dark:bg-green-900"
                            }`}
                          >
                            {item.type === "theory" ? (
                              <BookOpen
                                className={`h-4 w-4 ${
                                  item.type === "theory"
                                    ? "text-blue-600 dark:text-blue-400"
                                    : "text-green-600 dark:text-green-400"
                                }`}
                              />
                            ) : (
                              <Car className="h-4 w-4 text-green-600 dark:text-green-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                                {item.category}
                              </span>
                              <span
                                className={`rounded px-1.5 py-0.5 text-xs ${
                                  item.type === "theory"
                                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                                    : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                }`}
                              >
                                {item.type === "theory" ? "Теорія" : "Практика"}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {item.time}
                            </div>
                            <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                              <User className="h-3 w-3" />
                              {item.instructor}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
