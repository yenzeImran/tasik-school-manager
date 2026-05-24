import { Button } from "@/components/ui/button";
import { Bell, BookOpen, Users, BarChart3, CheckCircle, Clock, Award } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">RTSARS</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/dashboard">Get Started</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-6 text-5xl font-bold leading-tight text-foreground">
            Real-Time Student Activity
            <span className="text-primary"> Reporting System</span>
          </h1>
          <p className="mb-8 text-xl text-muted-foreground">
            Empowering parents, teachers, and administrators with instant insights into student
            activities, behavior, and academic progress for holistic education.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/dashboard">
                <Users className="mr-2 h-5 w-5" />
                Access Dashboard
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
            Complete School Monitoring Solution
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Real-Time Attendance
              </h3>
              <p className="text-muted-foreground">
                Track student attendance instantly with automated parent notifications for absences
                and tardiness.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <CheckCircle className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Behavior Tracking
              </h3>
              <p className="text-muted-foreground">
                Log positive and negative behaviors with detailed comments for comprehensive student
                development monitoring.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                <Bell className="h-6 w-6 text-warning" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Instant Notifications
              </h3>
              <p className="text-muted-foreground">
                Parents receive immediate alerts for all student activities via SMS and push
                notifications.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Assignment Management
              </h3>
              <p className="text-muted-foreground">
                Teachers post homework and assignments with deadlines, keeping parents informed of
                academic expectations.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Co-curricular Activities
              </h3>
              <p className="text-muted-foreground">
                Track participation and performance in sports, clubs, and extracurricular activities
                for holistic development.
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                Comprehensive Reports
              </h3>
              <p className="text-muted-foreground">
                Generate detailed holistic reports combining academics, behavior, and activities for
                informed decision-making.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary">Real-Time</div>
              <p className="text-muted-foreground">Activity Updates</p>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-accent">360°</div>
              <p className="text-muted-foreground">Holistic Monitoring</p>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary">99%</div>
              <p className="text-muted-foreground">System Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">Ready to Transform School Monitoring?</h2>
          <p className="mb-8 text-xl opacity-90">
            Join Setlight Secondary School and experience the future of parent-school engagement.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/dashboard">Access Your Dashboard</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>
            &copy; 2025 RTSARS - Setlight Secondary School, Entebbe. Developed by Kiggundu Imran &
            Nakitende Bernadette
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
