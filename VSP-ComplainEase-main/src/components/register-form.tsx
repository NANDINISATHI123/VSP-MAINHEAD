'use client';

import Link from 'next/link';
import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { User, Phone, Lock, Loader2 } from 'lucide-react';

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
import { registerAction, type AuthState } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full hover:bg-primary/90" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      Create Account
    </Button>
  )
}

export function RegisterForm() {
  const [state, formAction] = React.useActionState(registerAction, null);
  const router = useRouter();
  const { toast } = useToast();
    
  React.useEffect(() => {
    if (!state) return;

    if (state.success && state.user) {
      localStorage.setItem('currentUser', JSON.stringify(state.user));
      toast({
        title: "Account Created",
        description: "You have been successfully registered and logged in.",
      });
      router.push('/dashboard');
    } else if (state.error) {
      toast({
        variant: "destructive",
        title: "Registration Failed",
        description: state.error,
      });
    }
  }, [state, router, toast]);

  return (
    <Card className="w-full max-w-md mx-auto border-0 shadow-none sm:border sm:shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Register</CardTitle>
        <CardDescription>
          Create a new account to start submitting complaints. Already have an
          account?{' '}
          <Link
            href="/login"
            className="underline text-primary"
          >
            Login
          </Link>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
            <Label htmlFor="register-name">Name</Label>
            <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="register-name" name="name" placeholder="Your Full Name" required className="pl-10" />
            </div>
            </div>
            <div className="space-y-2">
            <Label htmlFor="register-phone">Phone Number</Label>
            <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="register-phone" name="phone" placeholder="Your Phone Number" required className="pl-10" />
            </div>
            </div>
            <div className="space-y-2">
            <Label htmlFor="register-password">Password</Label>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="register-password" name="password" type="password" required placeholder="••••••••" className="pl-10" />
            </div>
            </div>
            <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
