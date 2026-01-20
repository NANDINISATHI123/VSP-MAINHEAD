import Link from 'next/link';
import { Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function LandingNavbar() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center bg-background/95 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 border-b">
      <Link href="/" className="flex items-center justify-center gap-2">
        <Wrench className="h-6 w-6 text-primary" />
        <span className="font-semibold">VSP ComplainEase</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
        <Link href="/" className="text-sm font-medium hover:underline underline-offset-4 hidden sm:block">
          Home
        </Link>
        <Link href="/contact" className="text-sm font-medium hover:underline underline-offset-4 hidden sm:block">
          Contact Us
        </Link>
        <Link href="/feedback" className="text-sm font-medium hover:underline underline-offset-4 hidden sm:block">
          Feedback
        </Link>
        <Link href="/login">
            <Button variant="outline" size="sm">User Login</Button>
        </Link>
         <Link href="/admin/login">
            <Button variant="ghost" size="sm">Admin Login</Button>
        </Link>
      </nav>
    </header>
  );
}
