"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, FileText, Clock, CheckCircle, XCircle, Search, Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Solicitation {
  id: string
  title: string
  type: string
  status: "draft" | "open" | "closed" | "awarded"
  created_at: string
  deadline: string
  budget: number
  bid_count: number
}

export default function AgencyDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [solicitations, setSolicitations] = useState<Solicitation[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "agency") {
      router.push("/vendor/dashboard")
      return
    }
    setUser(parsedUser)

    // Mock solicitations data
    const mockSolicitations: Solicitation[] = [
      {
        id: "1",
        title: "HVAC System Replacement - Building A",
        type: "Construction",
        status: "open",
        created_at: "2025-01-15",
        deadline: "2025-02-15",
        budget: 250000,
        bid_count: 8,
      },
      {
        id: "2",
        title: "Property Management Services",
        type: "Services",
        status: "open",
        created_at: "2025-01-10",
        deadline: "2025-02-10",
        budget: 150000,
        bid_count: 12,
      },
      {
        id: "3",
        title: "Landscaping and Grounds Maintenance",
        type: "Services",
        status: "draft",
        created_at: "2025-01-20",
        deadline: "2025-03-01",
        budget: 75000,
        bid_count: 0,
      },
      {
        id: "4",
        title: "Roof Repair - Multiple Buildings",
        type: "Construction",
        status: "closed",
        created_at: "2024-12-01",
        deadline: "2025-01-05",
        budget: 180000,
        bid_count: 15,
      },
      {
        id: "5",
        title: "Security Services Contract",
        type: "Services",
        status: "awarded",
        created_at: "2024-11-15",
        deadline: "2024-12-20",
        budget: 200000,
        bid_count: 9,
      },
    ]
    setSolicitations(mockSolicitations)
  }, [router])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
      draft: { variant: "secondary", label: "Draft" },
      open: { variant: "default", label: "Open" },
      closed: { variant: "outline", label: "Closed" },
      awarded: { variant: "default", label: "Awarded" },
    }
    const config = variants[status] || variants.draft
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft":
        return <FileText className="h-4 w-4 text-muted-foreground" />
      case "open":
        return <Clock className="h-4 w-4 text-primary" />
      case "closed":
        return <XCircle className="h-4 w-4 text-muted-foreground" />
      case "awarded":
        return <CheckCircle className="h-4 w-4 text-accent" />
      default:
        return null
    }
  }

  const filteredSolicitations = solicitations.filter((sol) => {
    const matchesSearch = sol.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || sol.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: solicitations.length,
    open: solicitations.filter((s) => s.status === "open").length,
    draft: solicitations.filter((s) => s.status === "draft").length,
    closed: solicitations.filter((s) => s.status === "closed").length,
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-muted">
      <Navbar userRole="agency" />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Solicitations Dashboard</h1>
            <p className="text-muted-foreground">{user.organization}</p>
          </div>
          <Button size="lg" onClick={() => router.push("/agency/solicitations/new")}>
            <Plus className="mr-2 h-5 w-5" />
            Create Solicitation
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Solicitations</p>
                <p className="text-3xl font-bold text-foreground">{stats.total}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Open</p>
                <p className="text-3xl font-bold text-primary">{stats.open}</p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Drafts</p>
                <p className="text-3xl font-bold text-foreground">{stats.draft}</p>
              </div>
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Closed</p>
                <p className="text-3xl font-bold text-muted-foreground">{stats.closed}</p>
              </div>
              <XCircle className="h-8 w-8 text-muted-foreground" />
            </div>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search solicitations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
                <SelectItem value="awarded">Awarded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Solicitations Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Bids</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSolicitations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    No solicitations found
                  </TableCell>
                </TableRow>
              ) : (
                filteredSolicitations.map((solicitation) => (
                  <TableRow key={solicitation.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(solicitation.status)}
                        {getStatusBadge(solicitation.status)}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{solicitation.title}</TableCell>
                    <TableCell>{solicitation.type}</TableCell>
                    <TableCell>${solicitation.budget.toLocaleString()}</TableCell>
                    <TableCell>{new Date(solicitation.deadline).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{solicitation.bid_count} bids</Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(`/agency/solicitations/${solicitation.id}`)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  )
}
