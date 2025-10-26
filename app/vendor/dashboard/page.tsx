"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, Filter, Calendar, DollarSign, Building2, FileText, TrendingUp } from "lucide-react"
import Link from "next/link"

// Mock data for solicitations
const mockSolicitations = [
  {
    id: "SOL-2025-001",
    title: "HVAC System Replacement for Public Housing",
    agency: "Metro Housing Authority",
    category: "Construction",
    budget: 250000,
    deadline: "2025-02-15",
    status: "open",
    description: "Complete replacement of HVAC systems in 3 public housing buildings",
    postedDate: "2025-01-15",
  },
  {
    id: "SOL-2025-002",
    title: "Landscaping Services - Annual Contract",
    agency: "City Housing Department",
    category: "Maintenance",
    budget: 75000,
    deadline: "2025-02-20",
    status: "open",
    description: "Year-round landscaping and grounds maintenance services",
    postedDate: "2025-01-18",
  },
  {
    id: "SOL-2025-003",
    title: "Property Management Software Implementation",
    agency: "State Housing Commission",
    category: "Technology",
    budget: 150000,
    deadline: "2025-03-01",
    status: "open",
    description: "Implementation of comprehensive property management software system",
    postedDate: "2025-01-20",
  },
  {
    id: "SOL-2025-004",
    title: "Roof Repair and Waterproofing",
    agency: "Metro Housing Authority",
    category: "Construction",
    budget: 180000,
    deadline: "2025-02-28",
    status: "open",
    description: "Emergency roof repairs and waterproofing for 5 residential buildings",
    postedDate: "2025-01-22",
  },
  {
    id: "SOL-2025-005",
    title: "Legal Services - Housing Compliance",
    agency: "Regional Housing Board",
    category: "Professional Services",
    budget: 95000,
    deadline: "2025-03-10",
    status: "open",
    description: "Legal advisory services for housing compliance and tenant relations",
    postedDate: "2025-01-25",
  },
]

export default function VendorDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")

  const filteredSolicitations = mockSolicitations.filter((sol) => {
    const matchesSearch =
      sol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.agency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sol.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "all" || sol.category.toLowerCase() === selectedCategory

    const matchesBudget =
      selectedBudget === "all" ||
      (selectedBudget === "under-100k" && sol.budget < 100000) ||
      (selectedBudget === "100k-200k" && sol.budget >= 100000 && sol.budget < 200000) ||
      (selectedBudget === "over-200k" && sol.budget >= 200000)

    return matchesSearch && matchesCategory && matchesBudget
  })

  const stats = {
    available: mockSolicitations.length,
    submitted: 3,
    awarded: 1,
    totalValue: mockSolicitations.reduce((sum, sol) => sum + sol.budget, 0),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Vendor Dashboard</h1>
          <p className="text-slate-600">Browse and bid on procurement opportunities</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Available Opportunities</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.available}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Bids Submitted</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.submitted}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Contracts Awarded</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.awarded}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Total Value</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">${(stats.totalValue / 1000).toFixed(0)}K</p>
              </div>
              <div className="p-3 bg-amber-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="p-6 bg-white shadow-md mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, agency, or description..."
                className="pl-10"
              />
            </div>

            <div className="flex gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="construction">Construction</option>
                <option value="maintenance">Maintenance</option>
                <option value="professional services">Professional Services</option>
                <option value="technology">Technology</option>
              </select>

              <select
                value={selectedBudget}
                onChange={(e) => setSelectedBudget(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Budgets</option>
                <option value="under-100k">Under $100K</option>
                <option value="100k-200k">$100K - $200K</option>
                <option value="over-200k">Over $200K</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Solicitations List */}
        <div className="space-y-4">
          {filteredSolicitations.length === 0 ? (
            <Card className="p-12 bg-white shadow-md text-center">
              <Filter className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 text-lg">No solicitations match your filters</p>
              <p className="text-slate-500 text-sm mt-2">Try adjusting your search criteria</p>
            </Card>
          ) : (
            filteredSolicitations.map((sol) => (
              <Card key={sol.id} className="p-6 bg-white shadow-md hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900 mb-1">{sol.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            {sol.agency}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md font-medium">
                            {sol.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-700 mb-4">{sol.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-semibold">${sol.budget.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>Deadline: {new Date(sol.deadline).toLocaleDateString()}</span>
                      </div>
                      <div className="text-slate-500">Posted: {new Date(sol.postedDate).toLocaleDateString()}</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:ml-4">
                    <Link href={`/vendor/solicitations/${sol.id}`}>
                      <Button className="bg-blue-600 hover:bg-blue-700 w-full md:w-auto">View Details</Button>
                    </Link>
                    <Link href={`/vendor/bid/${sol.id}`}>
                      <Button variant="outline" className="w-full md:w-auto bg-transparent">
                        Submit Bid
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
