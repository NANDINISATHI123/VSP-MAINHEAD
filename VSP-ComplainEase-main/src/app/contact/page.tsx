import { LandingNavbar } from '@/components/landing-navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LandingNavbar />
      <main className="flex-1 pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12">
           <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Contact Us</CardTitle>
                    <CardDescription>
                        Have questions or need support? Fill out the form below.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" placeholder="Enter your name" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="Enter your email" />
                            </div>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="subject">Subject</Label>
                             <Input id="subject" placeholder="What is your message about?" />
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="message">Message</Label>
                             <Textarea id="message" placeholder="Please describe your inquiry" className="min-h-[150px]" />
                        </div>
                        <Button type="submit">Send Message</Button>
                    </form>
                </CardContent>
           </Card>
        </div>
      </main>
    </div>
  );
}
