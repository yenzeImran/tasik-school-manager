import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Upload } from "lucide-react";

export default function BulkImport() {
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [importType, setImportType] = useState<"students" | "grades" | "attendance">("students");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("importType", importType);

    try {
      const token = localStorage.getItem("authToken");

      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      const response = await fetch("/api/bulk-import", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      clearInterval(progressInterval);

      if (response.ok) {
        const data = await response.json();
        setProgress(100);
        toast.success(
          `Import successful! ${data.successfulRecords} records imported.`
        );
        setImporting(false);
        setProgress(0);
      } else {
        const error = await response.json();
        toast.error(error.message || "Import failed");
        setImporting(false);
      }
    } catch (error) {
      toast.error("An error occurred during import");
      setImporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Import</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Import Type</label>
            <select
              value={importType}
              onChange={(e) => setImportType(e.target.value as any)}
              className="w-full border rounded px-3 py-2 mt-2"
              disabled={importing}
            >
              <option value="students">Students</option>
              <option value="grades">Grades</option>
              <option value="attendance">Attendance</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">CSV File</label>
            <div className="mt-2 border-2 border-dashed rounded-lg p-8 text-center">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                disabled={importing}
                className="hidden"
                id="fileInput"
              />
              <label htmlFor="fileInput" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">
                  Click to upload CSV or drag and drop
                </p>
              </label>
            </div>
          </div>

          {importing && (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Importing {progress}%</p>
              <Progress value={progress} />
            </div>
          )}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">CSV Format Guide</h4>
          <p className="text-sm text-blue-800">
            {importType === "students" &&
              "Students: firstName, lastName, regNo, classLevel, section"}
            {importType === "grades" &&
              "Grades: studentId, assignmentId, score, feedback"}
            {importType === "attendance" &&
              "Attendance: studentId, date, status (present/absent/late/excused)"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
