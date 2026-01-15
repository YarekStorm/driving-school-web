"use client"

import type React from "react"

import { useState } from "react"
import { X, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { saveEnrollment } from "@/lib/storage"
import type { Enrollment } from "@/lib/types"

interface EnrollmentModalProps {
  isOpen: boolean
  onClose: () => void
  preselectedCourse?: "A" | "B" | "C"
}

export function EnrollmentModal({ isOpen, onClose, preselectedCourse = "B" }: EnrollmentModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    selectedCourse: preselectedCourse,
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = "Введіть ПІБ"
    if (!formData.phone.trim()) newErrors.phone = "Введіть телефон"
    if (!formData.email.trim()) newErrors.email = "Введіть email"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Невірний формат email"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const enrollment: Enrollment = {
      id: `enroll_${Date.now()}`,
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      selectedCourse: formData.selectedCourse,
      enrollmentDate: new Date().toISOString(),
      testResults: [],
    }

    saveEnrollment(enrollment)
    setIsSubmitted(true)
  }

  const handleClose = () => {
    setIsSubmitted(false)
    setFormData({ fullName: "", phone: "", email: "", selectedCourse: "B" })
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-lg bg-background p-6 shadow-xl">
        <button onClick={handleClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
          <X className="h-5 w-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-foreground">Успішно!</h3>
            <p className="mb-6 text-muted-foreground">
              Ваша заявка на навчання прийнята. Ми зв'яжемося з вами найближчим часом.
            </p>
            <Button onClick={handleClose}>Закрити</Button>
          </div>
        ) : (
          <>
            <h2 className="mb-6 text-xl font-semibold text-foreground">Записатися на курс</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fullName">ПІБ *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Іванов Іван Іванович"
                  className={errors.fullName ? "border-red-500" : ""}
                />
                {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
              </div>

              <div>
                <Label htmlFor="phone">Телефон *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+380 (XX) XXX-XX-XX"
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="example@email.com"
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <Label>Категорія курсу</Label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["A", "B", "C"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFormData({ ...formData, selectedCourse: cat })}
                      className={`rounded-lg border p-3 text-center transition-colors ${
                        formData.selectedCourse === cat
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-lg font-bold">{cat}</span>
                      <p className="text-xs text-muted-foreground">
                        {cat === "A" ? "Мотоцикл" : cat === "B" ? "Легкове авто" : "Вантажівка"}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full">
                Надіслати заявку
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
