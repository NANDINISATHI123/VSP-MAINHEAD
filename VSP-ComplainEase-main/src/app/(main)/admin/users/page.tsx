'use client';

import dynamic from 'next/dynamic';
import { useUsers } from "@/hooks/use-users";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const UsersDataTable = dynamic(() => import('@/components/admin/users-data-table').then(mod => mod.UsersDataTable), {
    ssr: false,
    loading: () => <Skeleton className="h-[400px]" />,
});

export default function AdminUsersPage() {
  const { users, loading } = useUsers();

  if (loading) {
    return (
        <div className="flex flex-col gap-6">
            <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
                <Skeleton className="h-28" />
            </div>
            <Skeleton className="h-96" />
        </div>
    );
  }

  const totalUsers = users.length;

  return (
    <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalUsers}</div>
                    <p className="text-xs text-muted-foreground">
                    Registered on the platform
                    </p>
                </CardContent>
            </Card>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>User Accounts</CardTitle>
                <CardDescription>
                 A real-time list of all registered users.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <UsersDataTable data={users} />
            </CardContent>
            <CardFooter>
              <div className="text-xs text-muted-foreground">
                Showing <strong>1-{users.length}</strong> of <strong>{users.length}</strong>{" "}
                users
              </div>
            </CardFooter>
        </Card>
    </div>
  );
}
