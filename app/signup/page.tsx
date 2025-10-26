"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Building2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [role, setRole] = useState<"agency" | "vendor">("agency")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organization: "",
  })

  useEffect(() => {
    const roleParam = searchParams.get("role")
    if (roleParam === "vendor") {
      setRole("vendor")
    }
  }, [searchParams])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock authentication - store user data in localStorage
    const userData = {
      ...formData,
      role,
      id: Math.random().toString(36).substr(2, 9),
    }
    localStorage.setItem("user", JSON.stringify(userData))

    // Redirect based on role
    if (role === "agency") {
      router.push("/agency/dashboard")
    } else {
      router.push("/vendor/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Building2 className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">ProcureAI</span>
        </div>

        <h1 className="text-2xl font-bold text-center mb-2">Create Your Account</h1>
        <p className="text-muted-foreground text-center mb-6">
          Join as a {role === "agency" ? "Housing Agency" : "Vendor"}
        </p>

        {/* Role Selection */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => setRole("agency")}
            className={`p-4 rounded-lg border-2 transition-colors ${
              role === "agency" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <Building2 className="h-6 w-6 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">Housing Agency</div>
          </button>
          <button
            type="button"
            onClick={() => setRole("vendor")}
            className={`p-4 rounded-lg border-2 transition-colors ${
              role === "vendor" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
            }`}
          >
            <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
            <div className="text-sm font-medium">Vendor</div>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="organization">{role === "agency" ? "Agency Name" : "Company Name"}</Label>
            <Input
              id="organization"
              type="text"
              required
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <Button type="submit" className="w-full">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  )
}
