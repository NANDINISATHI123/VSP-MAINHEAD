'use client';

import Link from "next/link";
import { useMemo } from "react";
import dynamic from 'next/dynamic';
import { PlusCircle, Clock, Activity, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import { useUserComplaints } from "@/hooks/use-user-complaints";
import { useAuth } from "@/hooks/use-auth";
import { Skeleton } from "@/components/ui/skeleton";

const ComplaintTable = dynamic(() => import('@/components/complaint-table').then(mod => mod.ComplaintTable), {
  ssr: false,
  loading: () => <Skeleton className="h-96" />
});


export default function Dashboard() {
  const { currentUser } = useAuth();
  const { complaints: userComplaints, loading } = useUserComplaints(currentUser?.id);

  const stats = useMemo(() => {
    return {
      pending: userComplaints.filter(c => c.status === 'Pending').length,
      inProgress: userComplaints.filter(c => c.status === 'In-Progress').length,
      resolved: userComplaints.filter(c => c.status === 'Resolved').length,
    }
  }, [userComplaints]);

  const pendingComplaints = useMemo(() => userComplaints.filter(c => c.status === 'Pending'), [userComplaints]);
  const inProgressComplaints = useMemo(() => userComplaints.filter(c => c.status === 'In-Progress'), [userComplaints]);
  const resolvedComplaints = useMemo(() => userComplaints.filter(c => c.status === 'Resolved'), [userComplaints]);


  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pending Complaints</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{stats.pending}</div>
                <p className="text-xs text-muted-foreground">Awaiting assignment</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In-Progress</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{stats.inProgress}</div>
                <p className="text-xs text-muted-foreground">Currently being worked on</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved Complaints</CardTitle>
                 <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{stats.resolved}</div>
                <p className="text-xs text-muted-foreground">Issues fixed and closed</p>
                </CardContent>
            </Card>
      </div>
      <Tabs defaultValue="all">
          <div className="flex items-center">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="in-progress">In-Progress</TabsTrigger>
              <TabsTrigger value="resolved">
                Resolved
              </TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
              <Link href="/complaints/new">
                <Button size="sm" className="h-8 gap-1 bg-primary hover:bg-primary/90">
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    New Complaint
                  </span>
                </Button>
              </Link>
            </div>
          </div>
          <TabsContent value="all">
             <ComplaintTable 
                complaints={userComplaints}
                title="All Complaints"
                description="A list of all complaints you have submitted."
             />
          </TabsContent>
          <TabsContent value="pending">
             <ComplaintTable 
                complaints={pendingComplaints}
                title="Pending Complaints"
                description="These complaints are awaiting assignment."
             />
          </TabsContent>
          <TabsContent value="in-progress">
             <ComplaintTable 
                complaints={inProgressComplaints}
                title="In-Progress Complaints"
                description="These complaints are currently being worked on."
             />
          </TabsContent>
          <TabsContent value="resolved">
             <ComplaintTable 
                complaints={resolvedComplaints}
                title="Resolved Complaints"
                description="These complaints have been fixed and closed."
             />
          </TabsContent>
        </Tabs>
    </>
  );
}
