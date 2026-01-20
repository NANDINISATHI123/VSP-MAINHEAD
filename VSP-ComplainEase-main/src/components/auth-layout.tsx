'use client';

import { Wrench } from 'lucide-react';
import type { ReactNode } from 'react';

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="hidden bg-steel-blue-gradient lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-12 text-white">
        <div className="text-center">
            <Wrench className="mx-auto h-24 w-24 mb-6" />
            <h1 className="text-5xl font-bold font-headline">VSP ComplainEase</h1>
            <p className="mt-4 text-xl">
              Efficiently managing complaints for a stronger steel plant.
            </p>
        </div>
        <div className="absolute bottom-6 text-sm">
            &copy; 2024 Visakhapatnam Steel Plant. All rights reserved.
        </div>
      </div>
      <div className="flex items-center justify-center min-h-screen p-6 bg-background">
        {children}
      </div>
       <style jsx global>{`
        .bg-steel-blue-gradient {
          background: linear-gradient(135deg, hsl(var(--primary)), hsl(210, 45%, 40%));
        }
      `}</style>
    </div>
  );
}
