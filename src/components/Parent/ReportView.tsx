import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface Report {
  id: string;
  reportType: string;
  overallPerformance: string;
  summary: string;
  createdAt: Date;
}

interface Props {
  studentId: string;
}

export default function ReportView({ studentId }: Props) {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentId) return;
    fetchReports();
  }, [studentId]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `/api/students/${studentId}/reports`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setReports(data);
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async (reportId: string) => {
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `/api/reports/${reportId}/download`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `report-${reportId}.pdf`;
        a.click();
      }
    } catch (error) {
      console.error("Failed to download report:", error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {reports.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-gray-500">
            No reports available yet
          </CardContent>
        </Card>
      ) : (
        reports.map((report) => (
          <Card key={report.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="capitalize">{report.reportType} Report</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Generated on {new Date(report.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadReport(report.id)}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900">Performance Level</h4>
                <p className="text-lg font-bold mt-1">{report.overallPerformance}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Summary</h4>
                <p className="text-gray-700 mt-1">{report.summary}</p>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
