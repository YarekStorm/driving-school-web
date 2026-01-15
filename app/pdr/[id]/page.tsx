"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { getPdrTopics } from "@/lib/storage"
import type { PdrTopic } from "@/lib/types"

export default function PdrTopicPage() {
  const params = useParams()
  const router = useRouter()
  const [topic, setTopic] = useState<PdrTopic | null>(null)

  useEffect(() => {
    const topics = getPdrTopics()
    const found = topics.find((t) => t.id === params.id)
    if (found) {
      setTopic(found)
    }
  }, [params.id])

  if (!topic) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Тема не знайдена</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "ПДР", href: "/pdr" }, { label: topic.title }]} />

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl text-foreground">{topic.title}</CardTitle>
            <p className="text-muted-foreground">{topic.description}</p>
          </CardHeader>
          <CardContent>
            <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: topic.content }} />
          </CardContent>
        </Card>

        <div className="mt-6">
          <Button variant="outline" onClick={() => router.push("/pdr")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Назад до ПДР
          </Button>
        </div>
      </div>
    </div>
  )
}
