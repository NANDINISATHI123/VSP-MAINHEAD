'use client';

import * as React from "react";
import dynamic from 'next/dynamic';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Wrench, ShieldCheck, HardHat, Clock } from "lucide-react";
import { useComplaints } from "@/hooks/use-complaints";
import { useWorkers } from "@/hooks/use-workers";
import { Skeleton } from "@/components/ui/skeleton";

// Dynamically import heavy components
const ComplaintsChart = dynamic(() => import('@/components/admin/complaints-chart'), {
  ssr: false,
  loading: () => <Skeleton className="h-[350px]" />,
});
const ComplaintsDataTable = dynamic(() => import('@/components/admin/complaints-data-table').then(mod => mod.ComplaintsDataTable), {
  ssr: false,
  loading: () => <Skeleton className="h-[400px]" />,
});


export default function AdminDashboard() {
  const { complaints, loading: complaintsLoading } = useComplaints();
  const { workers, loading: workersLoading } = useWorkers();

  const isLoading = complaintsLoading || workersLoading;

  const stats = React.useMemo(() => {
    if (isLoading) return { total: 0, pending: 0, resolved: 0, workers: 0 };
    return {
      total: complaints.length,
      pending: complaints.filter(c => c.status === 'Pending').length,
      resolved: complaints.filter(c => c.status === 'Resolved').length,
      workers: workers.length,
    }
  }, [complaints, workers, isLoading]);


  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <Skeleton className="h-[550px]" />
          </div>
          <Skeleton className="h-[550px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Complaints
            </CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              Across all departments
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Issues
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting worker assignment
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved This Month</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">+{stats.resolved}</div>
            <p className="text-xs text-muted-foreground">
              Issues fixed and closed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Workers
            </CardTitle>
            <HardHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.workers}</div>
            <p className="text-xs text-muted-foreground">
              Available for assignment
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Complaint Overview</CardTitle>
              <CardDescription>
                A complete list of all registered complaints.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <ComplaintsDataTable data={complaints} workers={workers} />
            </CardContent>
            <CardFooter>
              <div className="text-xs text-muted-foreground">
                Showing <strong>1-{complaints.length}</strong> of <strong>{complaints.length}</strong>{" "}
                complaints
              </div>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Weekly complaint submission trends.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <ComplaintsChart complaints={complaints} />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
