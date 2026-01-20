'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { LandingNavbar } from '@/components/landing-navbar';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingNavbar />
      <main className="flex-1">
        <section className="w-full pt-20 md:pt-24 lg:pt-32 border-b text-white bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(210,45%,40%))]">
          <div className="px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem]">
                  Streamline Your Plant's Complaint Management
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-50 md:text-xl my-6">
                  VSP ComplainEase is the official system for Visakhapatnam Steel Plant staff to submit, track, and resolve issues efficiently.
                </p>
                <div className="space-x-4">
                  <Link href="/register">
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Register a Complaint</Button>
                  </Link>
                  <Link href="/login">
                    <Button variant="secondary">Check Status</Button>
                  </Link>
                </div>
              </div>
              <div className="flex justify-center items-center">
                 <Image
                    src="https://images.unsplash.com/photo-1581299894349-933835a26a1b"
                    width="600"
                    height="400"
                    alt="Visakhapatnam Steel Plant"
                    className="w-full h-auto rounded-xl object-cover"
                    priority
                    data-ai-hint="steel factory"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container space-y-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">How It Works</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  A simple, three-step process to get your issues resolved quickly.
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-1 text-center p-4 rounded-lg transition-all hover:bg-muted hover:shadow-md">
                <h3 className="text-lg font-bold">1. Submit</h3>
                <p className="text-sm text-muted-foreground">
                  Quickly submit a new complaint with details, location, and an optional photo.
                </p>
              </div>
              <div className="grid gap-1 text-center p-4 rounded-lg transition-all hover:bg-muted hover:shadow-md">
                <h3 className="text-lg font-bold">2. Track</h3>
                <p className="text-sm text-muted-foreground">
                  Follow the status of your complaint in real-time from your personal dashboard.
                </p>
              </div>
              <div className="grid gap-1 text-center p-4 rounded-lg transition-all hover:bg-muted hover:shadow-md">
                <h3 className="text-lg font-bold">3. Resolve</h3>
                <p className="text-sm text-muted-foreground">
                  Get notified when your issue is assigned, in-progress, and finally resolved by our team.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 VSP ComplainEase. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
