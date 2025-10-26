import Link from "next/link"
import { Building2, Users, Sparkles, TrendingUp, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">ProcureAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            AI-Powered Procurement Platform
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
            Streamline Housing Agency Procurement with AI
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Connect housing agencies with qualified vendors through intelligent solicitation management and automated
            bid analysis
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup?role=agency">
              <Button size="lg" className="w-full sm:w-auto">
                <Building2 className="mr-2 h-5 w-5" />
                For Housing Agencies
              </Button>
            </Link>
            <Link href="/signup?role=vendor">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                <Users className="mr-2 h-5 w-5" />
                For Vendors
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-primary-foreground/80">Housing Agencies</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">17,000+</div>
              <div className="text-primary-foreground/80">Qualified Vendors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$2.5B+</div>
              <div className="text-primary-foreground/80">Contracts Awarded</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose ProcureAI?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leverage AI to make procurement faster, more transparent, and more efficient
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">AI-Powered Solicitations</h3>
            <p className="text-muted-foreground">
              Generate comprehensive solicitation documents with AI assistance, ensuring compliance and clarity
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Intelligent Bid Analysis</h3>
            <p className="text-muted-foreground">
              Automatically analyze and compare bids with AI-generated insights and compliance checks
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Save Time</h3>
            <p className="text-muted-foreground">
              Reduce procurement cycle time by up to 60% with automated workflows and smart matching
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Compliance Built-In</h3>
            <p className="text-muted-foreground">
              Ensure HUD guidelines and Section 3 compliance with automated checks and documentation
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Vendor Network</h3>
            <p className="text-muted-foreground">
              Access a curated network of 17,000+ pre-qualified vendors across all service categories
            </p>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Building2 className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">Transparent Process</h3>
            <p className="text-muted-foreground">
              Complete audit trail and transparent evaluation process for accountability and fairness
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Procurement Process?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of housing agencies and thousands of vendors already using ProcureAI
          </p>
          <Link href="/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 ProcureAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
