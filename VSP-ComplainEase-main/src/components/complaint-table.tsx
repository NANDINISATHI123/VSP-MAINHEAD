'use client';

import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import { format } from "date-fns";
import type { Complaint } from "@/lib/types";

export const ComplaintTable = ({ complaints, title, description }: { complaints: Complaint[], title: string, description: string }) => {
    if (!complaints) {
        return null;
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Complaint ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="hidden md:table-cell">
                            Description
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                            Created at
                        </TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {complaints.length > 0 ? (
                            complaints.map(complaint => (
                                <TableRow key={complaint.id}>
                                    <TableCell className="font-medium">{complaint.id}</TableCell>
                                    <TableCell>
                                        <StatusBadge status={complaint.status} />
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell max-w-sm truncate">
                                        {complaint.description}
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {format(new Date(complaint.createdAt), "PPP")}
                                    </TableCell>
                                    <TableCell>
                                        <Link href={`/complaints/${complaint.id}`}>
                                        <Button variant="outline" size="sm">View</Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                             <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No {title.toLowerCase()} found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
