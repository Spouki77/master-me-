import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/layout/Navbar";
import { PlayCircle, BookOpen, BrainCircuit, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

          <div className="container px-4 md:px-6 flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              The #1 Learning Platform for Med Students
            </div>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
              Master Medical Sciences with <span className="text-primary">Structured Learning</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Stop struggling with scattered resources. MasterMed combines short video lessons, summarized articles, and interactive quizzes into one modular platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  Start Learning Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/modules">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Modules
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need to ace your exams</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We've designed a learning experience that fits your busy schedule and helps you retain information longer.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-card p-8 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <PlayCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Video Lessons</h3>
                <p className="text-muted-foreground">
                  High-yield, short videos that break down complex topics into digestible chunks. Perfect for quick reviews.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-card p-8 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6">
                  <BookOpen className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Summarized Articles</h3>
                <p className="text-muted-foreground">
                  Concise, easy-to-read summaries for every module. Great for reinforcing what you've watched.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-card p-8 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                  <BrainCircuit className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Interactive Quizzes</h3>
                <p className="text-muted-foreground">
                  Test your knowledge immediately after each topic. Active recall is the best way to learn medicine.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Target Audience */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-6">Built for every stage of your journey</h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Medical Students (Years 1-6)</h4>
                      <p className="text-muted-foreground">Structured study plans and self-assessment tools to help you pass exams with confidence.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Residents</h4>
                      <p className="text-muted-foreground">Quick review and refreshers on core topics when you need them most.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-secondary flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Educators</h4>
                      <p className="text-muted-foreground">A platform to organize your material and track student progress effectively.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-[400px] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-border flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>
                <span className="text-muted-foreground/50 font-medium">Illustration / Dashboard Preview</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-border bg-muted/30">
        <div className="container px-4 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} MasterMed. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
