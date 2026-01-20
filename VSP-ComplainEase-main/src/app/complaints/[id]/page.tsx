'use client';

import Link from "next/link";
import Image from "next/image";
import { useParams } from 'next/navigation';
import { ChevronLeft, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useComplaint } from "@/hooks/use-complaint";
import MapPlaceholder from "@/components/map-placeholder";
import { StatusBadge } from "@/components/status-badge";
import { Separator } from "@/components/ui/separator";
import { format, formatDistanceToNow } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

export default function ComplaintDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { complaint, loading } = useComplaint(id);

  if (loading) {
    return (
        <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4">
             <Skeleton className="h-10 w-1/2" />
             <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
                <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                    <Skeleton className="h-96" />
                    <Skeleton className="h-48" />
                </div>
                <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                    <Skeleton className="h-64" />
                    <Skeleton className="h-48" />
                </div>
             </div>
        </div>
    );
  }

  if (!complaint) {
    return (
        <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="outline" size="icon" className="h-7 w-7">
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Back</span>
                    </Button>
                </Link>
                <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                    Complaint Not Found
                </h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Error</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>The complaint with ID <span className="font-mono">{id}</span> could not be found.</p>
                </CardContent>
            </Card>
        </div>
    );
  }
  
  return (
    <div className="mx-auto grid max-w-5xl flex-1 auto-rows-max gap-4">
       <div className="flex items-center gap-4">
        <Link href="/dashboard">
            <Button variant="outline" size="icon" className="h-7 w-7">
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
            </Button>
        </Link>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Complaint <span className="text-primary">{complaint.id}</span>
        </h1>
        <Badge variant="outline" className="ml-auto sm:ml-0">
          <StatusBadge status={complaint.status} />
        </Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
        <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
            <Card>
                <CardHeader className="flex flex-row items-start bg-muted/50">
                    <div className="grid gap-0.5">
                    <CardTitle className="group flex items-center gap-2 text-lg">
                        Issue Overview
                    </CardTitle>
                    <CardDescription>Date: {format(new Date(complaint.createdAt), "PPP")}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="p-6 text-sm">
                    <div className="grid gap-3">
                        <div className="font-semibold">Complaint Details</div>
                        <p className="text-muted-foreground">{complaint.description}</p>
                    </div>
                    <Separator className="my-4" />
                     <div className="grid gap-3">
                        <div className="font-semibold">Category</div>
                        <p className="text-muted-foreground">{complaint.category || "Not specified"}</p>
                    </div>
                    <Separator className="my-4" />
                    <div className="grid gap-3">
                        <div className="font-semibold">Image Submitted</div>
                         {complaint.imageUrl && <div className="rounded-lg overflow-hidden border">
                            <Image
                                alt="Complaint image"
                                className="aspect-video w-full object-cover"
                                height="300"
                                src={complaint.imageUrl}
                                width="600"
                                data-ai-hint="industrial machinery"
                            />
                        </div>}
                    </div>
                    <Separator className="my-4" />
                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-3">
                            <div className="font-semibold">Submitted By</div>
                            <address className="grid gap-0.5 not-italic text-muted-foreground">
                            <span>{complaint.userName}</span>
                            <span>Plant Staff</span>
                            </address>
                        </div>
                        <div className="grid auto-rows-max gap-3">
                            <div className="font-semibold">Assigned To</div>
                            <div className="text-muted-foreground">{complaint.workerName || "Not Assigned"}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Status Timeline</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    {complaint.logs.map((log, index) => (
                         <div className="flex items-start gap-4" key={index}>
                            <div className="flex flex-col items-center">
                                <div className="w-4 h-4 rounded-full bg-primary mt-1" />
                                {index < complaint.logs.length - 1 && <div className="flex-1 w-px bg-primary/50" />}
                            </div>
                            <div>
                                <p className="font-medium text-sm">{log.status}</p>
                                <p className="text-sm text-muted-foreground">{log.notes}</p>
                                <time className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}</time>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Location</CardTitle>
                </CardHeader>
                <CardContent>
                    <MapPlaceholder location={complaint.location} />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
