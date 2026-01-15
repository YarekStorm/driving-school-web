"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Clock,
  Award,
  Phone,
  MapPin,
  Calendar,
  Users,
  GraduationCap,
  Car,
  Bike,
  Truck,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { EnrollmentModal } from "@/components/enrollment-modal"

const features = [
  {
    icon: Users,
    title: "Досвідчені інструктори",
    description: "Наші інструктори мають багаторічний досвід та індивідуальний підхід до кожного учня.",
  },
  {
    icon: Clock,
    title: "Гнучкий графік навчання",
    description: "Підберіть зручний час для занять відповідно до вашого розкладу.",
  },
  {
    icon: GraduationCap,
    title: "Підготовка до іспиту",
    description: "Ефективна система тестування для успішного складання теоретичного іспиту.",
  },
]

const courses = [
  {
    category: "A" as const,
    icon: Bike,
    title: "Категорія A",
    subtitle: "Мотоцикли",
    description: "Підготовка для керування мотоциклами та моторолерами.",
    duration: "2 місяці",
    price: "8 000 грн",
  },
  {
    category: "B" as const,
    icon: Car,
    title: "Категорія B",
    subtitle: "Легкові автомобілі",
    description: "Найпопулярніший курс для керування легковими автомобілями.",
    duration: "3 місяці",
    price: "12 000 грн",
  },
  {
    category: "C" as const,
    icon: Truck,
    title: "Категорія C",
    subtitle: "Вантажні автомобілі",
    description: "Професійна підготовка водіїв вантажних автомобілів.",
    duration: "4 місяці",
    price: "15 000 грн",
  },
]

const faqItems = [
  {
    question: "Скільки часу потрібно для підготовки до іспиту?",
    answer:
      "Зазвичай підготовка займає від 2 до 4 тижнів регулярних занять. Це залежить від вашого темпу навчання та часу, який ви можете приділити щодня.",
  },
  {
    question: "Чи можна проходити тести онлайн?",
    answer:
      "Так, наша платформа дозволяє проходити тести онлайн у будь-який зручний час. Ви можете тренуватися вдома або в дорозі.",
  },
  {
    question: "Скільки питань на офіційному іспиті?",
    answer:
      "Офіційний теоретичний іспит містить 20 питань. Для успішного складання потрібно правильно відповісти мінімум на 18 питань.",
  },
  {
    question: "Чи є обмеження по часу на іспиті?",
    answer:
      "Так, на офіційному іспиті дається 20 хвилин для відповіді на всі питання. Наш режим 'Екзамен' також має таймер для реалістичної практики.",
  },
  {
    question: "Які категорії посвідчень можна отримати?",
    answer:
      "Ми підготуємо вас до іспитів на категорії A (мотоцикли), B (легкові автомобілі) та C (вантажні автомобілі). Кожна категорія має свої специфічні питання.",
  },
]

export default function HomePage() {
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<"A" | "B" | "C">("B")

  const handleEnrollClick = (category: "A" | "B" | "C") => {
    setSelectedCourse(category)
    setIsEnrollmentOpen(true)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-xl">
              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Ласкаво просимо в <span className="text-primary">AutoSchool</span>
              </h1>
              <p className="mb-8 text-lg text-muted-foreground">
                Ефективна підготовка до теоретичного іспиту з ПДР. Сучасні методи навчання, актуальні тести та підтримка
                на кожному кроці.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/tests">
                  <Button size="lg" className="gap-2">
                    <BookOpen className="h-5 w-5" />
                    Почати тести
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 bg-transparent"
                  onClick={() => setIsEnrollmentOpen(true)}
                >
                  Записатися на курс
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="/images/7a0b853e-6cc9-4b2e-a7b0-d28db1c04499.png"
                  alt="Щаслива випускниця автошколи з посвідченням водія"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-xl bg-background p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Award className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">95% успішності</p>
                    <p className="text-xs text-muted-foreground">наших випускників</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Наші курси</h2>
            <p className="text-muted-foreground">Оберіть категорію для навчання</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {courses.map((course) => (
              <Card
                key={course.category}
                className="group relative overflow-hidden border-border transition-all hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <course.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="mb-1 inline-block rounded bg-accent/50 px-2 py-0.5 text-xs font-medium text-accent-foreground">
                    {course.subtitle}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{course.title}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{course.description}</p>
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      <Clock className="mr-1 inline h-4 w-4" />
                      {course.duration}
                    </span>
                    <span className="font-semibold text-primary">{course.price}</span>
                  </div>
                  <Button className="w-full gap-2" onClick={() => handleEnrollClick(course.category)}>
                    Записатися
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/courses">
              <Button variant="outline" className="gap-2 bg-transparent">
                Детальніше про курси
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Чому обирають нас</h2>
            <p className="text-muted-foreground">Все необхідне для успішного складання іспиту</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="border-border transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Часті запитання</h2>
            <p className="text-muted-foreground">Відповіді на популярні питання про навчання</p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Контакти</h2>
            <p className="text-muted-foreground">Зв'яжіться з нами для отримання детальної інформації</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-border">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Телефон</p>
                  <p className="font-medium text-foreground">+380 (63) 03 09 818</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Адреса</p>
                  <p className="font-medium text-foreground">м. Львів, вул. Степана Бандери, 10</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Графік роботи</p>
                  <p className="font-medium text-foreground">Пн-Сб: 9:00 - 18:00</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enrollment Modal */}
      <EnrollmentModal
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        preselectedCourse={selectedCourse}
      />
    </div>
  )
}
