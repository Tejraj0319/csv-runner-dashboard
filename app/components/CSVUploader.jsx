
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { parseCSV } from "@/utils/parseCSV";
import Dashboard from "./Dashboard";

export default function CSVUploader() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const parsed = await parseCSV(file);
      setData(parsed);
      setError(""); // Clear previous errors
    } catch (err) {
      // Ensure error is a clean string
      const message = typeof err === "string" ? err : err.message;
      setError(message.trim());
      setData([]); // Clear previous data on error
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      {/* Upload Card */}
      <Card className="p-6 w-full max-w-md text-center">
        <h2 className="text-xl font-semibold mb-4">Upload CSV</h2>
        <input type="file" accept=".csv" onChange={handleFileChange} />
      </Card>

      {/* Error Alert */}
      {error && (
        <Alert className="text-red-600 w-full max-w-md">
          {error}
        </Alert>
      )}

      {/* Dashboard */}
      {data.length > 0 && <Dashboard data={data} />}
    </div>
  );
}
