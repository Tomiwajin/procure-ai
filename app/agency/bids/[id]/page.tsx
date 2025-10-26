"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Award,
  FileText,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock data for bids
const mockBids = [
  {
    id: "BID-001",
    vendor: "ABC Construction Co.",
    amount: 235000,
    timeline: "10 weeks",
    score: 92,
    strengths: ["Competitive pricing", "Strong track record", "Fast timeline"],
    concerns: ["Limited local experience"],
    status: "under-review",
  },
  {
    id: "BID-002",
    vendor: "Premier HVAC Services",
    amount: 248000,
    timeline: "12 weeks",
    score: 88,
    strengths: ["Excellent certifications", "Local presence", "Detailed approach"],
    concerns: ["Higher cost", "Longer timeline"],
    status: "under-review",
  },
  {
    id: "BID-003",
    vendor: "Quality Mechanical Systems",
    amount: 265000,
    timeline: "14 weeks",
    score: 75,
    strengths: ["Comprehensive warranty", "Premium materials"],
    concerns: ["Highest cost", "Longest timeline", "Limited references"],
    status: "under-review",
  },
  {
    id: "BID-004",
    vendor: "Reliable Climate Control",
    amount: 242000,
    timeline: "11 weeks",
    score: 85,
    strengths: ["Good balance of cost and quality", "Solid experience"],
    concerns: ["Average technical approach"],
    status: "under-review",
  },
]

const mockSolicitation = {
  id: "SOL-2025-001",
  title: "HVAC System Replacement for Public Housing",
  budget: 250000,
  deadline: "2025-02-15",
  totalBids: 4,
}

export default function BidAnalysisPage() {
  const params = useParams()
  const [selectedBid, setSelectedBid] = useState<string | null>(null)
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false)
  const [aiInsights, setAiInsights] = useState<string>("")

  const generateAIInsights = async () => {
    setIsGeneratingInsights(true)
    try {
      const response = await fetch("/api/analyze-bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          solicitation: mockSolicitation,
          bids: mockBids,
        }),
      })

      const data = await response.json()
      setAiInsights(data.insights)
    } catch (error) {
      console.error("Error generating insights:", error)
      setAiInsights("Unable to generate insights at this time.")
    } finally {
      setIsGeneratingInsights(false)
    }
  }

  const awardBid = (bidId: string) => {
    console.log("Awarding bid:", bidId)
    alert(`Bid ${bidId} has been awarded!`)
  }

  const rejectBid = (bidId: string) => {
    console.log("Rejecting bid:", bidId)
    alert(`Bid ${bidId} has been rejected.`)
  }

  const averageBid = mockBids.reduce((sum, bid) => sum + bid.amount, 0) / mockBids.length
  const lowestBid = Math.min(...mockBids.map((b) => b.amount))
  const highestBid = Math.max(...mockBids.map((b) => b.amount))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/agency/dashboard">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Bid Analysis</h1>
          <p className="text-slate-600">{mockSolicitation.title}</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Total Bids</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{mockBids.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Lowest Bid</p>
                <p className="text-3xl font-bold text-green-600 mt-2">${(lowestBid / 1000).toFixed(0)}K</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingDown className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Average Bid</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">${(averageBid / 1000).toFixed(0)}K</p>
              </div>
              <div className="p-3 bg-slate-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-slate-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Budget</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  ${(mockSolicitation.budget / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* AI Insights Section */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 shadow-lg mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-600 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">AI-Powered Bid Analysis</h2>
              <p className="text-slate-700 mb-4">
                Get intelligent insights and recommendations based on all submitted bids
              </p>

              {!aiInsights && !isGeneratingInsights && (
                <Button onClick={generateAIInsights} className="bg-blue-600 hover:bg-blue-700">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate AI Insights
                </Button>
              )}

              {isGeneratingInsights && (
                <div className="flex items-center gap-3 text-blue-700">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                  <span>Analyzing bids with AI...</span>
                </div>
              )}

              {aiInsights && (
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-slate-900 mb-3">Analysis Results</h3>
                  <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{aiInsights}</p>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Bids Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockBids.map((bid) => (
            <Card
              key={bid.id}
              className={`p-6 bg-white shadow-md hover:shadow-lg transition-shadow cursor-pointer ${
                selectedBid === bid.id ? "ring-2 ring-blue-600" : ""
              }`}
              onClick={() => setSelectedBid(bid.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{bid.vendor}</h3>
                  <p className="text-sm text-slate-600">{bid.id}</p>
                </div>
                <div className="text-right">
                  <div
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                      bid.score >= 90
                        ? "bg-green-100 text-green-700"
                        : bid.score >= 80
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    Score: {bid.score}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm text-slate-600 font-medium">Bid Amount</p>
                  <p className="text-2xl font-bold text-slate-900">${bid.amount.toLocaleString()}</p>
                  <p
                    className={`text-sm ${bid.amount < mockSolicitation.budget ? "text-green-600" : "text-amber-600"}`}
                  >
                    {bid.amount < mockSolicitation.budget
                      ? `$${(mockSolicitation.budget - bid.amount).toLocaleString()} under budget`
                      : `$${(bid.amount - mockSolicitation.budget).toLocaleString()} over budget`}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">Timeline</p>
                  <p className="text-2xl font-bold text-slate-900">{bid.timeline}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    Strengths
                  </p>
                  <ul className="space-y-1">
                    {bid.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-slate-700 pl-6">
                        • {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    Concerns
                  </p>
                  <ul className="space-y-1">
                    {bid.concerns.map((concern, index) => (
                      <li key={index} className="text-sm text-slate-700 pl-6">
                        • {concern}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-200">
                <Button onClick={() => awardBid(bid.id)} className="flex-1 bg-green-600 hover:bg-green-700">
                  <Award className="mr-2 h-4 w-4" />
                  Award
                </Button>
                <Button onClick={() => rejectBid(bid.id)} variant="outline" className="flex-1 bg-transparent">
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
