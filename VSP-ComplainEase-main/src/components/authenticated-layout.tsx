'use client';

import Link from "next/link";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Users,
  Wrench,
  Menu,
  PlusCircle,
  LayoutDashboard,
  ClipboardList,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { UserNav } from "@/components/user-nav";
import { cn } from "@/lib/utils";
import { ComplaintsProvider } from "@/providers/complaints-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { useAuth } from "@/hooks/use-auth";

function AuthenticatedLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = useAuth();
  const isAdmin = currentUser?.id === 'admin';

  React.useEffect(() => {
    if (!currentUser) {
      router.push('/login');
      return;
    }

    const onAdminRoute = pathname.startsWith('/admin');

    // If a regular user tries to access an admin route, redirect them.
    if (!isAdmin && onAdminRoute) {
      router.push('/dashboard');
      return;
    }

    // If an admin tries to access a user-only page, redirect them.
    if (isAdmin && (pathname.startsWith('/dashboard') || pathname.startsWith('/complaints/new'))) {
      router.push('/admin');
      return;
    }
    
  }, [currentUser, isAdmin, router, pathname]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-full bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Authenticating...</p>
      </div>
    );
  }

  const userNavProps = isAdmin 
    ? { name: "Admin", email: "admin@vsp.co.in" }
    : { name: currentUser?.name || '', email: currentUser?.phone || '' };

  const navLinkClasses = "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary";
  const activeNavLinkClasses = "bg-muted text-primary";
  const mobileNavLinkClasses = "mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground";
  const activeMobileNavLinkClasses = "bg-muted"

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Wrench className="h-6 w-6 text-primary" />
              <span className="font-headline">VSP ComplainEase</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {isAdmin ? (
                <>
                  <Link
                    href="/admin"
                    className={cn(navLinkClasses, (pathname === '/admin' || pathname.startsWith('/admin/complaints')) && activeNavLinkClasses)}
                  >
                    <ClipboardList className="h-4 w-4" />
                    Complaints
                  </Link>
                  <Link
                    href="/admin/users"
                    className={cn(navLinkClasses, pathname.startsWith('/admin/users') && activeNavLinkClasses)}
                  >
                    <Users className="h-4 w-4" />
                    Users
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/dashboard"
                    className={cn(navLinkClasses, pathname.startsWith('/dashboard') && activeNavLinkClasses)}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    User Dashboard
                  </Link>
                  <Link
                    href="/complaints/new"
                    className={cn(navLinkClasses, pathname.startsWith('/complaints/new') && activeNavLinkClasses)}
                  >
                    <PlusCircle className="h-4 w-4" />
                    New Complaint
                  </Link>
                </>
              )}
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>Need Help?</CardTitle>
                <CardDescription>
                  Contact support for any issues with the portal.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <Link href="/contact" className="w-full">
                  <Button size="sm" className="w-full">
                    Contact Support
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <SheetHeader className="h-0 p-0 space-y-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-lg font-semibold mb-4"
                >
                  <Wrench className="h-6 w-6 text-primary" />
                  <span className="sr-only">VSP ComplainEase</span>
                </Link>
                {isAdmin ? (
                  <>
                    <Link
                      href="/admin"
                      className={cn(mobileNavLinkClasses, (pathname === '/admin' || pathname.startsWith('/admin/complaints')) && activeMobileNavLinkClasses)}
                    >
                      <ClipboardList className="h-5 w-5" />
                      Complaints
                    </Link>
                    <Link
                      href="/admin/users"
                      className={cn(mobileNavLinkClasses, pathname.startsWith('/admin/users') && activeMobileNavLinkClasses)}
                    >
                      <Users className="h-5 w-5" />
                      Users
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                       href="/dashboard"
                       className={cn(mobileNavLinkClasses, pathname.startsWith('/dashboard') && activeMobileNavLinkClasses)}
                    >
                      <LayoutDashboard className="h-5 w-5" />
                      User Dashboard
                    </Link>
                    <Link
                      href="/complaints/new"
                      className={cn(mobileNavLinkClasses, pathname.startsWith('/complaints/new') && activeMobileNavLinkClasses)}
                    >
                      <PlusCircle className="h-5 w-5" />
                      New Complaint
                    </Link>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1" />
          <UserNav {...userNavProps} onLogout={handleLogout} />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ComplaintsProvider>
        <AuthenticatedLayoutContent>{children}</AuthenticatedLayoutContent>
      </ComplaintsProvider>
    </AuthProvider>
  );
}
