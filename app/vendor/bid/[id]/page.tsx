"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Upload, FileText, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock solicitation data
const mockSolicitation = {
  id: "SOL-2025-001",
  title: "HVAC System Replacement for Public Housing",
  agency: "Metro Housing Authority",
  category: "Construction",
  budget: 250000,
  deadline: "2025-02-15",
  description: "Complete replacement of HVAC systems in 3 public housing buildings",
  requirements: "Licensed HVAC contractor with 5+ years experience, EPA certification required",
  evaluation:
    "Bids will be evaluated based on: Price (40%), Technical Approach (30%), Experience (20%), Timeline (10%)",
}

export default function BidSubmissionPage() {
  const params = useParams()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  // Form state
  const [bidData, setBidData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    bidAmount: "",
    timeline: "",
    approach: "",
    experience: "",
    certifications: "",
    references: "",
  })

  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])

  const updateField = (field: string, value: string) => {
    setBidData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const fileNames = Array.from(files).map((f) => f.name)
      setUploadedFiles((prev) => [...prev, ...fileNames])
    }
  }

  const submitBid = () => {
    console.log("Submitting bid:", bidData)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <Card className="p-12 max-w-2xl mx-4 bg-white shadow-xl text-center">
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Bid Submitted Successfully!</h1>
            <p className="text-slate-600 text-lg">Your bid has been submitted for review</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-6 mb-6 text-left">
            <h3 className="font-semibold text-slate-900 mb-3">Submission Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Solicitation:</span>
                <span className="font-medium text-slate-900">{mockSolicitation.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Bid Amount:</span>
                <span className="font-medium text-slate-900">${Number(bidData.bidAmount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Timeline:</span>
                <span className="font-medium text-slate-900">{bidData.timeline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Submitted:</span>
                <span className="font-medium text-slate-900">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Link href="/vendor/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700">Return to Dashboard</Button>
            </Link>
            <Button variant="outline" onClick={() => window.print()}>
              Print Confirmation
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/vendor/dashboard">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Submit Bid</h1>
          <p className="text-slate-600">Complete all sections to submit your bid</p>
        </div>

        {/* Solicitation Summary */}
        <Card className="p-6 bg-white shadow-md mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900 mb-1">{mockSolicitation.title}</h2>
              <p className="text-slate-600 text-sm">{mockSolicitation.agency}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-600">Budget:</span>
              <span className="ml-2 font-semibold text-slate-900">${mockSolicitation.budget.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-slate-600">Deadline:</span>
              <span className="ml-2 font-semibold text-slate-900">
                {new Date(mockSolicitation.deadline).toLocaleDateString()}
              </span>
            </div>
          </div>
        </Card>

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
            <span className="text-sm font-medium text-slate-700">Company Info</span>
            <span className="text-sm font-medium text-slate-700">Bid Details</span>
            <span className="text-sm font-medium text-slate-700">Documents</span>
          </div>
        </div>

        {/* Step 1: Company Information */}
        {step === 1 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Company Information</h2>

            <div className="space-y-6">
              <div>
                <Label htmlFor="companyName" className="text-slate-700 font-medium">
                  Company Name *
                </Label>
                <Input
                  id="companyName"
                  value={bidData.companyName}
                  onChange={(e) => updateField("companyName", e.target.value)}
                  placeholder="Your Company LLC"
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="contactName" className="text-slate-700 font-medium">
                  Contact Person *
                </Label>
                <Input
                  id="contactName"
                  value={bidData.contactName}
                  onChange={(e) => updateField("contactName", e.target.value)}
                  placeholder="John Smith"
                  className="mt-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="text-slate-700 font-medium">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={bidData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="john@company.com"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-slate-700 font-medium">
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={bidData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="(555) 123-4567"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="certifications" className="text-slate-700 font-medium">
                  Certifications & Licenses *
                </Label>
                <Textarea
                  id="certifications"
                  value={bidData.certifications}
                  onChange={(e) => updateField("certifications", e.target.value)}
                  placeholder="List all relevant certifications, licenses, and registrations..."
                  className="mt-2 min-h-[100px]"
                />
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button onClick={() => setStep(2)} className="bg-blue-600 hover:bg-blue-700">
                Next Step
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Bid Details */}
        {step === 2 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Bid Details</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bidAmount" className="text-slate-700 font-medium">
                    Bid Amount ($) *
                  </Label>
                  <Input
                    id="bidAmount"
                    type="number"
                    value={bidData.bidAmount}
                    onChange={(e) => updateField("bidAmount", e.target.value)}
                    placeholder="250000"
                    className="mt-2"
                  />
                  <p className="text-sm text-slate-500 mt-1">Budget: ${mockSolicitation.budget.toLocaleString()}</p>
                </div>

                <div>
                  <Label htmlFor="timeline" className="text-slate-700 font-medium">
                    Project Timeline *
                  </Label>
                  <Input
                    id="timeline"
                    value={bidData.timeline}
                    onChange={(e) => updateField("timeline", e.target.value)}
                    placeholder="e.g., 12 weeks"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="approach" className="text-slate-700 font-medium">
                  Technical Approach *
                </Label>
                <Textarea
                  id="approach"
                  value={bidData.approach}
                  onChange={(e) => updateField("approach", e.target.value)}
                  placeholder="Describe your technical approach, methodology, and implementation plan..."
                  className="mt-2 min-h-[150px]"
                />
              </div>

              <div>
                <Label htmlFor="experience" className="text-slate-700 font-medium">
                  Relevant Experience *
                </Label>
                <Textarea
                  id="experience"
                  value={bidData.experience}
                  onChange={(e) => updateField("experience", e.target.value)}
                  placeholder="Describe similar projects you've completed, including scope and outcomes..."
                  className="mt-2 min-h-[150px]"
                />
              </div>

              <div>
                <Label htmlFor="references" className="text-slate-700 font-medium">
                  References
                </Label>
                <Textarea
                  id="references"
                  value={bidData.references}
                  onChange={(e) => updateField("references", e.target.value)}
                  placeholder="Provide contact information for 2-3 professional references..."
                  className="mt-2 min-h-[100px]"
                />
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button onClick={() => setStep(1)} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button onClick={() => setStep(3)} className="bg-blue-600 hover:bg-blue-700">
                Next Step
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Documents & Submit */}
        {step === 3 && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Supporting Documents</h2>

            <div className="space-y-6">
              <div>
                <Label className="text-slate-700 font-medium mb-3 block">Upload Documents</Label>
                <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <Upload className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 mb-2">Drag and drop files here, or click to browse</p>
                  <p className="text-sm text-slate-500 mb-4">PDF, DOC, DOCX up to 10MB each</p>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.doc,.docx"
                  />
                  <label htmlFor="file-upload">
                    <Button type="button" variant="outline" className="cursor-pointer bg-transparent" asChild>
                      <span>Select Files</span>
                    </Button>
                  </label>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-medium text-slate-700">Uploaded Files:</p>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-slate-700">{file}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Required Documents</h4>
                    <ul className="text-sm text-amber-800 space-y-1">
                      <li>• Company registration and business license</li>
                      <li>• Insurance certificates (General Liability, Workers Comp)</li>
                      <li>• Professional certifications and licenses</li>
                      <li>• Financial statements or bonding capacity</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-3">Bid Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Company:</span>
                    <span className="font-medium text-slate-900">{bidData.companyName || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Contact:</span>
                    <span className="font-medium text-slate-900">{bidData.contactName || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Bid Amount:</span>
                    <span className="font-medium text-slate-900">
                      ${bidData.bidAmount ? Number(bidData.bidAmount).toLocaleString() : "Not provided"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Timeline:</span>
                    <span className="font-medium text-slate-900">{bidData.timeline || "Not provided"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Documents:</span>
                    <span className="font-medium text-slate-900">{uploadedFiles.length} files</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <Button onClick={() => setStep(2)} variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button onClick={submitBid} className="bg-blue-600 hover:bg-blue-700">
                Submit Bid
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
