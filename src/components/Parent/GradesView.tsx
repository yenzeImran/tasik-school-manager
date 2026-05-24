import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Grade {
  id: string;
  assignmentTitle: string;
  subjectName: string;
  score: number;
  grade: string;
  feedback: string;
  submittedAt: Date;
}

interface Props {
  studentId: string;
}

export default function GradesView({ studentId }: Props) {
  const [grades, setGrades] = useState<Grade[]>([]);
  const [loading, setLoading] = useState(false);
  const [averageScore, setAverageScore] = useState(0);

  useEffect(() => {
    if (!studentId) return;
    fetchGrades();
  }, [studentId]);

  const fetchGrades = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `/api/students/${studentId}/grades`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setGrades(data.grades || []);
        setAverageScore(data.average || 0);
      }
    } catch (error) {
      console.error("Failed to fetch grades:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Average Score</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{averageScore.toFixed(1)}/100</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Grades & Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Feedback</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grades.map((grade) => (
                  <TableRow key={grade.id}>
                    <TableCell className="font-medium">{grade.assignmentTitle}</TableCell>
                    <TableCell>{grade.subjectName}</TableCell>
                    <TableCell className="font-semibold">{grade.score}/100</TableCell>
                    <TableCell>
                      <span className="font-bold text-lg">{grade.grade}</span>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {grade.feedback || "No feedback"}
                    </TableCell>
                    <TableCell>
                      {new Date(grade.submittedAt).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
