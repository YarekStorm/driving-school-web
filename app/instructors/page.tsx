"use client"

import { useState, useEffect } from "react"
import { Star, Award, Car, Bike, Truck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getInstructors } from "@/lib/storage"
import type { Instructor } from "@/lib/types"

const categoryIcons = {
  A: Bike,
  B: Car,
  C: Truck,
}

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([])
  const [filter, setFilter] = useState<"all" | "A" | "B" | "C">("all")

  useEffect(() => {
    setInstructors(getInstructors())
  }, [])

  const filteredInstructors =
    filter === "all" ? instructors : instructors.filter((inst) => inst.categories.includes(filter))

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Інструктори" }]} />

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Наші інструктори</h1>
          <p className="text-muted-foreground">Досвідчені професіонали, які допоможуть вам стати впевненим водієм</p>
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

        {/* Instructors grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredInstructors.map((instructor) => (
            <Card key={instructor.id} className="overflow-hidden border-border transition-shadow hover:shadow-lg">
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={instructor.photo || "/placeholder.svg"}
                  alt={instructor.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="mb-1 text-lg font-semibold text-foreground">{instructor.name}</h3>

                <div className="mb-3 flex items-center gap-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium">{instructor.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    <Award className="mr-1 inline h-4 w-4" />
                    {instructor.experience} років досвіду
                  </span>
                </div>

                <p className="mb-3 text-sm text-muted-foreground">{instructor.description}</p>

                <div className="flex flex-wrap gap-2">
                  {instructor.categories.map((cat) => {
                    const Icon = categoryIcons[cat]
                    return (
                      <span
                        key={cat}
                        className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                      >
                        <Icon className="h-3 w-3" />
                        Категорія {cat}
                      </span>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredInstructors.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">Інструкторів з обраною категорією не знайдено</p>
          </div>
        )}
      </div>
    </div>
  )
}
