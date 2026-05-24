import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ProgressData {
  academicScore: number;
  attendanceRate: number;
  behaviorScore: number;
  overallPerformance: string;
  achievements: number;
}

interface Props {
  studentId: string;
}

export default function StudentProgress({ studentId }: Props) {
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentId) return;
    fetchProgress();
  }, [studentId]);

  const fetchProgress = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `/api/students/${studentId}/progress`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setProgress(data);
      }
    } catch (error) {
      console.error("Failed to fetch progress:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !progress) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Academic Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Academic Score</span>
              <span className="text-sm font-semibold">{progress.academicScore}%</span>
            </div>
            <Progress value={progress.academicScore} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Attendance Rate</span>
              <span className="text-sm font-semibold">{progress.attendanceRate}%</span>
            </div>
            <Progress value={progress.attendanceRate} className="h-2" />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">Behavior Score</span>
              <span className="text-sm font-semibold">{progress.behaviorScore}%</span>
            </div>
            <Progress value={progress.behaviorScore} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Overall Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="text-gray-600">Performance Level:</span>
            <p className="text-xl font-bold mt-1">{progress.overallPerformance}</p>
          </div>
          <div>
            <span className="text-gray-600">Total Achievements:</span>
            <p className="text-xl font-bold mt-1">{progress.achievements}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
