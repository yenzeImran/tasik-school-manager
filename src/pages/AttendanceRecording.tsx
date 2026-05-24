import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";

const AttendanceRecording = ()=>{
    return(
<div>
{/* Add this section inside the Teacher Dashboard, before the Tabs component */}
<Card className="mb-6 p-6">
  <h2 className="mb-4 text-xl font-bold">Bulk Attendance Management</h2>
  <div className="space-y-4">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Select Date
        </label>
        <input
          type="date"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          Default Status
        </label>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            // Add onClick handler to set default status
          >
            Present
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            // Add onClick handler to set default status
          >
            Absent
          </Button>
        </div>
      </div>
    </div>

    <div className="space-y-2">
      <label className="text-sm font-medium text-muted-foreground">
        Upload Student List
      </label>
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 p-6 text-center">
        <UploadCloud className="mx-auto h-10 w-10 text-muted-foreground" />
        <div className="mt-4 flex text-sm text-muted-foreground">
          <label
            htmlFor="file-upload"
            className="relative cursor-pointer rounded-md bg-background font-medium text-primary hover:text-primary/90 focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
          >
            <span>Upload a file</span>
            <input
              id="file-upload"
              name="file-upload"
              type="file"
              className="sr-only"
              accept=".xlsx,.xls,.csv"
            />
          </label>
          <p className="pl-1">or drag and drop</p>
        </div>
        <p className="text-xs text-muted-foreground">
          Excel or CSV up to 10MB
        </p>
      </div>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="px-4 py-2 text-left text-sm font-medium text-muted-foreground">
              Student Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-muted-foreground">
              ID
            </th>
            <th className="px-4 py-2 text-left text-sm font-medium text-muted-foreground">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {[
            { id: "S001", name: "John Doe" },
            { id: "S002", name: "Jane Smith" },
            { id: "S003", name: "Mike Johnson" },
          ].map((student) => (
            <tr key={student.id} className="hover:bg-muted/50">
              <td className="whitespace-nowrap px-4 py-3">{student.name}</td>
              <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                {student.id}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <select
                  className="rounded-md border border-input bg-background px-3 py-1 text-sm"
                  // Add onChange handler
                >
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                  <option value="excused">Excused</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="flex justify-end gap-2 pt-4">
      <Button variant="outline">Cancel</Button>
      <Button>Save Attendance</Button>
    </div>
  </div>
</Card>
</div>
    )
};
export default AttendanceRecording