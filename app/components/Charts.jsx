"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";

export default function Charts({ data, perPersonStats }) {
  // Total miles per person
  const totalByPerson = perPersonStats.map(p => ({
    person: p.person,
    total: p.max + p.min + parseFloat(p.avg)
  }));

  return (
    <div className="flex flex-col gap-6">
      <Card className="p-4">
        <h3 className="font-semibold mb-2">Miles by Person</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={totalByPerson}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="person" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
