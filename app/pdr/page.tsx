"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, BookOpen, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getPdrTopics } from "@/lib/storage"
import type { PdrTopic } from "@/lib/types"

export default function PdrPage() {
  const [topics, setTopics] = useState<PdrTopic[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    setTopics(getPdrTopics())
  }, [])

  const filteredTopics = topics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "ПДР" }]} />

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Правила дорожнього руху</h1>
          <p className="text-muted-foreground">Вивчайте теоретичний матеріал для успішного складання іспиту</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Пошук тем..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {filteredTopics.length === 0 ? (
          <div className="py-12 text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">Теми не знайдено</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic) => (
              <Card key={topic.id} className="border-border transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{topic.title}</CardTitle>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/pdr/${topic.id}`}>
                    <Button variant="outline" className="w-full gap-2 bg-transparent">
                      Читати
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
