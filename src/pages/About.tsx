import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <nav className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <BookOpen className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">RTSARS</span>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </nav>
      </header>

      <div className="container mx-auto max-w-4xl px-4 py-12">
        <h1 className="mb-8 text-4xl font-bold text-foreground">About RTSARS</h1>

        <Card className="mb-8 p-6">
          <h2 className="mb-4 text-2xl font-semibold text-card-foreground">
            Real-Time Student Activity Reporting System
          </h2>
          <p className="mb-4 text-muted-foreground">
            RTSARS represents a conceptual shift from traditional Management Information Systems
            (MIS) to an Engagement Information System (EIS), transforming school-parent
            communication from periodic "data dumps" to continuous, meaningful dialogue.
          </p>
          <p className="text-muted-foreground">
            Developed for Setlight Secondary School in Entebbe, Uganda, this system bridges the gap
            between academic progress tracking and holistic student development monitoring,
            empowering parents with real-time insights into their children's school life.
          </p>
        </Card>

        <div className="mb-8 space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">Theoretical Foundation</h2>

          <Card className="p-6">
            <h3 className="mb-3 text-xl font-semibold text-card-foreground">
              Epstein's Theory of Overlapping Spheres of Influence
            </h3>
            <p className="text-muted-foreground">
              RTSARS is grounded in Joyce Epstein's research demonstrating that student success is
              maximized when the Family Sphere and School Sphere actively collaborate. The system
              facilitates Type 2 (Communicating) and Type 4 (Learning at Home) involvement through
              continuous digital dialogue and real-time activity monitoring.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="mb-3 text-xl font-semibold text-card-foreground">
              DeLone and McLean IS Success Model
            </h3>
            <p className="text-muted-foreground">
              The system's effectiveness is evaluated through six dimensions: System Quality,
              Information Quality, Service Quality, Use, User Satisfaction, and Net Benefits,
              ensuring both pedagogical soundness and technical viability.
            </p>
          </Card>
        </div>

        <div className="mb-8 space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">Key Objectives</h2>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-4">
              <h3 className="mb-2 font-semibold text-card-foreground">Real-Time Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Instant tracking of attendance, behavior, academic progress, and co-curricular
                activities
              </p>
            </Card>

            <Card className="p-4">
              <h3 className="mb-2 font-semibold text-card-foreground">
                Enhanced Parent Involvement
              </h3>
              <p className="text-sm text-muted-foreground">
                Bridge the communication gap between school and home with immediate notifications
              </p>
            </Card>

            <Card className="p-4">
              <h3 className="mb-2 font-semibold text-card-foreground">Holistic Development</h3>
              <p className="text-sm text-muted-foreground">
                Track the full spectrum of student life beyond just academic grades
              </p>
            </Card>

            <Card className="p-4">
              <h3 className="mb-2 font-semibold text-card-foreground">Data-Driven Insights</h3>
              <p className="text-sm text-muted-foreground">
                Generate comprehensive reports for informed decision-making by all stakeholders
              </p>
            </Card>
          </div>
        </div>

        <Card className="mb-8 bg-muted p-6">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">Research Team</h2>
          <div className="space-y-2 text-muted-foreground">
            <p>
              <strong>Researchers:</strong> Kiggundu Imran (LUCTBSM2307/004) & Nakitende
              Bernadette (LUCTBSM2307/006)
            </p>
            <p>
              <strong>Institution:</strong> Limkokwing University of Creative Technology, Uganda
            </p>
            <p>
              <strong>Supervisors:</strong> Mr. Ssemuga Francis & Mr. Ssenyonjo John
            </p>
            <p>
              <strong>Partner School:</strong> Setlight Secondary School, Entebbe
            </p>
          </div>
        </Card>

        <div className="text-center">
          <Button size="lg" asChild>
            <Link to="/dashboard">Access Your Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default About;
