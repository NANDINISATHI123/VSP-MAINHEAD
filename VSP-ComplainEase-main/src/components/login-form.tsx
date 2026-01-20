'use client';

import Link from 'next/link';
import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { User, Lock, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from "@/hooks/use-toast";
import { loginAction, type AuthState } from '@/app/actions';


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full hover:bg-primary/90" disabled={pending}>
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Login
        </Button>
    )
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, null);
  const router = useRouter();
  const { toast } = useToast();
  
  React.useEffect(() => {
    if (!state) return;

    if (state.success) {
      if (state.isAdmin) {
         toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Admin login is separate. Please use the admin login page.",
          });
      } else if (state.user) {
        localStorage.setItem('currentUser', JSON.stringify(state.user));
        router.push('/dashboard');
      }
    } else if (state.error) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: state.error,
      });
    }
  }, [state, router, toast]);

  return (
    <Card className="w-full max-w-md mx-auto border-0 shadow-none sm:border sm:shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">User Login</CardTitle>
        <CardDescription>
          Enter your credentials to access your account. Don&apos;t have an
          account?{' '}
          <Link
            href="/register"
            className="underline text-primary"
          >
            Register here.
          </Link>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="role" value="user" />
            <div className="space-y-2">
            <Label htmlFor="login-name">Name</Label>
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  id="login-name" 
                  name="name"
                  placeholder="e.g., Ramesh Kumar" 
                  required 
                  className="pl-10" 
                />
            </div>
            </div>
            <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  id="login-password" 
                  name="password"
                  type="password" 
                  required 
                  placeholder="••••••••"
                  className="pl-10" 
                />
            </div>
            </div>
            <div className="flex justify-end text-sm">
                 <Link href="/admin/login" className="underline text-primary/80 hover:text-primary">Are you an admin?</Link>
            </div>
            <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
