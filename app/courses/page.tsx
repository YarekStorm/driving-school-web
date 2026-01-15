"use client"

import { useState } from "react"
import { Car, Bike, Truck, Clock, Users, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { EnrollmentModal } from "@/components/enrollment-modal"

const courses = [
  {
    category: "A" as const,
    icon: Bike,
    title: "Категорія A",
    subtitle: "Мотоцикли",
    description: "Повний курс підготовки для керування мотоциклами та моторолерами будь-якої потужності.",
    duration: "2 місяці",
    lessons: "20 практичних занять",
    price: "8 000 грн",
    features: [
      "Теорія ПДР - 30 годин",
      "Практика на майданчику - 10 годин",
      "Практика в місті - 10 годин",
      "Підготовка до іспиту в сервісному центрі",
      "Необмежений доступ до онлайн тестів",
    ],
  },
  {
    category: "B" as const,
    icon: Car,
    title: "Категорія B",
    subtitle: "Легкові автомобілі",
    description: "Найпопулярніший курс для керування легковими автомобілями масою до 3.5 тонни.",
    duration: "3 місяці",
    lessons: "30 практичних занять",
    price: "12 000 грн",
    features: [
      "Теорія ПДР - 40 годин",
      "Практика на майданчику - 10 годин",
      "Практика в місті - 20 годин",
      "Підготовка до іспиту в сервісному центрі",
      "Необмежений доступ до онлайн тестів",
      "Медичний огляд включено",
    ],
  },
  {
    category: "C" as const,
    icon: Truck,
    title: "Категорія C",
    subtitle: "Вантажні автомобілі",
    description: "Професійна підготовка водіїв вантажних автомобілів масою понад 3.5 тонни.",
    duration: "4 місяці",
    lessons: "40 практичних занять",
    price: "15 000 грн",
    features: [
      "Теорія ПДР - 50 годин",
      "Практика на майданчику - 15 годин",
      "Практика в місті - 25 годин",
      "Підготовка до іспиту в сервісному центрі",
      "Необмежений доступ до онлайн тестів",
      "Медичний огляд включено",
      "Сертифікат професійного водія",
    ],
  },
]

export default function CoursesPage() {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<"A" | "B" | "C">("B")

  const handleEnrollClick = (category: "A" | "B" | "C") => {
    setSelectedCourse(category)
    setIsEnrollmentOpen(true)
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Курси" }]} />

        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">Курси водіння</h1>
          <p className="text-muted-foreground">Оберіть категорію та почніть навчання вже сьогодні</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.category} className="flex flex-col border-border">
              <CardHeader className="pb-4">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                  <course.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="mb-1 inline-block w-fit rounded bg-accent/50 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                  {course.subtitle}
                </div>
                <CardTitle className="text-2xl">{course.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{course.description}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {course.lessons}
                  </span>
                </div>

                <ul className="mb-6 flex-1 space-y-2">
                  {course.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border pt-4">
                  <div className="mb-4 text-center">
                    <span className="text-3xl font-bold text-foreground">{course.price}</span>
                  </div>
                  <Button className="w-full gap-2" onClick={() => handleEnrollClick(course.category)}>
                    Записатися на курс
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <EnrollmentModal
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        preselectedCourse={selectedCourse}
      />
    </div>
  )
}
