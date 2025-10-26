"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Sparkles, ArrowLeft, ArrowRight, Save, Send } from "lucide-react"
import Link from "next/link"

export default function NewSolicitationPage() {
  const [step, setStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    budget: "",
    deadline: "",
    description: "",
    requirements: "",
    evaluation: "",
    terms: "",
  })

  const [aiPrompt, setAiPrompt] = useState("")

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const generateWithAI = async (field: string) => {
    setIsGenerating(true)
    try {
      const response = await fetch("/api/generate-solicitation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          field,
          context: formData,
          prompt: aiPrompt,
        }),
      })

      const data = await response.json()
      updateField(field, data.text)
      setAiPrompt("")
    } catch (error) {
      console.error("Error generating content:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const saveDraft = () => {
    console.log("Saving draft:", formData)
    alert("Draft saved successfully!")
  }

  const publishSolicitation = () => {
    console.log("Publishing solicitation:", formData)
    alert("Solicitation published successfully!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/agency/dashboard">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Create New Solicitation</h1>
          <p className="text-slate-600">Use AI assistance to create a comprehensive procurement solicitation</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                    step >= s ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && <div className={`flex-1 h-1 mx-2 ${step > s ? "bg-blue-600" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm font-medium text-slate-700">Basic Info</span>
            <span className="text-sm font-medium text-slate-700">Details</span>
            <span className="text-sm font-medium text-slate-700">Review</span>
          </div>
        </div>

        {/* Step 1: Basic Information */}
        {step === 1 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Basic Information</h2>

            <div className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-slate-700 font-medium">
                  Solicitation Title *
                </Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="e.g., HVAC System Replacement for Public Housing"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="category" className="text-slate-700 font-medium">
                  Category *
                </Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  <option value="construction">Construction</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="professional-services">Professional Services</option>
                  <option value="supplies">Supplies</option>
                  <option value="technology">Technology</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="budget" className="text-slate-700 font-medium">
                    Budget *
                  </Label>
                  <Input
                    id="budget"
                    type="number"
                    value={formData.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    placeholder="50000"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="deadline" className="text-slate-700 font-medium">
                    Submission Deadline *
                  </Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => updateField("deadline", e.target.value)}
                    className="mt-2"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button onClick={() => setStep(2)} className="bg-blue-600 hover:bg-blue-700">
                Next Step
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Detailed Information with AI */}
        {step === 2 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Detailed Information</h2>

            <div className="space-y-6">
              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-slate-700 font-medium">
                  Project Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="Describe the project scope, objectives, and background..."
                  className="mt-2 min-h-[120px]"
                />
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <Input
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Describe what you need and AI will generate the content..."
                        className="mb-2"
                      />
                      <Button
                        onClick={() => generateWithAI("description")}
                        disabled={isGenerating || !aiPrompt}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isGenerating ? "Generating..." : "Generate with AI"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <Label htmlFor="requirements" className="text-slate-700 font-medium">
                  Requirements & Specifications *
                </Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => updateField("requirements", e.target.value)}
                  placeholder="List technical requirements, qualifications, certifications..."
                  className="mt-2 min-h-[120px]"
                />
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <Input
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g., 'Licensed HVAC contractor with 5+ years experience'"
                        className="mb-2"
                      />
                      <Button
                        onClick={() => generateWithAI("requirements")}
                        disabled={isGenerating || !aiPrompt}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isGenerating ? "Generating..." : "Generate with AI"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Evaluation Criteria */}
              <div>
                <Label htmlFor="evaluation" className="text-slate-700 font-medium">
                  Evaluation Criteria *
                </Label>
                <Textarea
                  id="evaluation"
                  value={formData.evaluation}
                  onChange={(e) => updateField("evaluation", e.target.value)}
                  placeholder="How will bids be evaluated? (price, experience, approach, etc.)"
                  className="mt-2 min-h-[120px]"
                />
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <Input
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g., 'Standard evaluation criteria for construction projects'"
                        className="mb-2"
                      />
                      <Button
                        onClick={() => generateWithAI("evaluation")}
                        disabled={isGenerating || !aiPrompt}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isGenerating ? "Generating..." : "Generate with AI"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div>
                <Label htmlFor="terms" className="text-slate-700 font-medium">
                  Terms & Conditions
                </Label>
                <Textarea
                  id="terms"
                  value={formData.terms}
                  onChange={(e) => updateField("terms", e.target.value)}
                  placeholder="Payment terms, contract duration, special conditions..."
                  className="mt-2 min-h-[120px]"
                />
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <Input
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="e.g., 'Standard government contract terms'"
                        className="mb-2"
                      />
                      <Button
                        onClick={() => generateWithAI("terms")}
                        disabled={isGenerating || !aiPrompt}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isGenerating ? "Generating..." : "Generate with AI"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button onClick={() => setStep(1)} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button onClick={() => setStep(3)} className="bg-blue-600 hover:bg-blue-700">
                Review
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Review & Publish */}
        {step === 3 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Review & Publish</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm text-slate-600 font-medium">Title</p>
                  <p className="text-slate-900 font-semibold">{formData.title || "Not set"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Category</p>
                  <p className="text-slate-900 font-semibold">{formData.category || "Not set"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Budget</p>
                  <p className="text-slate-900 font-semibold">
                    ${formData.budget ? Number(formData.budget).toLocaleString() : "Not set"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Deadline</p>
                  <p className="text-slate-900 font-semibold">{formData.deadline || "Not set"}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
                <p className="text-slate-700 whitespace-pre-wrap">{formData.description || "Not provided"}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Requirements</h3>
                <p className="text-slate-700 whitespace-pre-wrap">{formData.requirements || "Not provided"}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Evaluation Criteria</h3>
                <p className="text-slate-700 whitespace-pre-wrap">{formData.evaluation || "Not provided"}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Terms & Conditions</h3>
                <p className="text-slate-700 whitespace-pre-wrap">{formData.terms || "Not provided"}</p>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button onClick={() => setStep(2)} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <div className="flex gap-3">
                <Button onClick={saveDraft} variant="outline">
                  <Save className="mr-2 h-4 w-4" />
                  Save Draft
                </Button>
                <Button onClick={publishSolicitation} className="bg-blue-600 hover:bg-blue-700">
                  <Send className="mr-2 h-4 w-4" />
                  Publish Solicitation
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
