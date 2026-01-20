"use client"

import * as React from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { format, subDays, isWithinInterval } from "date-fns"
import type { Complaint } from "@/lib/types"

type ComplaintsChartProps = {
  complaints: Complaint[]
}

export default function ComplaintsChart({ complaints }: ComplaintsChartProps) {
  const weeklyData = React.useMemo(() => {
    const today = new Date();
    const sevenDaysAgo = subDays(today, 6); // Start of the interval

    // Create a map to hold daily totals, initialized to 0.
    const dailyTotals = new Map<string, number>();
    
    // Create an array to hold the labels for the last 7 days in order.
    const labels = [];
    
    for (let i = 0; i < 7; i++) {
      const date = subDays(today, 6 - i);
      const dateString = format(date, 'yyyy-MM-dd');
      dailyTotals.set(dateString, 0);
      labels.push({ 
        date: dateString, 
        name: format(date, 'E') // "Mon", "Tue", etc.
      });
    }
    
    // Filter complaints to only include those from the last 7 days and aggregate them.
    complaints.forEach(complaint => {
      const complaintDate = new Date(complaint.createdAt);
      if (isWithinInterval(complaintDate, { start: sevenDaysAgo, end: today })) {
        const dateString = format(complaintDate, 'yyyy-MM-dd');
        if (dailyTotals.has(dateString)) {
          dailyTotals.set(dateString, dailyTotals.get(dateString)! + 1);
        }
      }
    });

    // Map the aggregated data back to the format the chart expects.
    return labels.map(label => ({
      name: label.name,
      total: dailyTotals.get(label.date) || 0,
    }));
  }, [complaints]);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={weeklyData}>
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
            cursor={{fill: 'hsl(var(--muted))'}}
            contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
            }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
