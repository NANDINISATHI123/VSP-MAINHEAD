import { LandingNavbar } from '@/components/landing-navbar';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Smile, Meh, Frown } from 'lucide-react';

export default function FeedbackPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LandingNavbar />
      <main className="flex-1 pt-20">
        <div className="container mx-auto px-4 md:px-6 py-12">
           <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Provide Feedback</CardTitle>
                    <CardDescription>
                        We value your opinion. Let us know how we're doing.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        <div className="space-y-3">
                            <Label>How would you rate your overall experience?</Label>
                            <RadioGroup defaultValue="neutral" className="flex justify-around items-center pt-2">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="bad" id="r1" />
                                    <Label htmlFor="r1" className="flex flex-col items-center gap-2 cursor-pointer">
                                        <Frown className="h-8 w-8 text-destructive" />
                                        Bad
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="neutral" id="r2" />
                                    <Label htmlFor="r2" className="flex flex-col items-center gap-2 cursor-pointer">
                                        <Meh className="h-8 w-8 text-accent" />
                                        Neutral
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="good" id="r3" />
                                    <Label htmlFor="r3" className="flex flex-col items-center gap-2 cursor-pointer">
                                        <Smile className="h-8 w-8 text-success" />
                                        Good
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="feedback-message">What can we improve?</Label>
                             <Textarea id="feedback-message" placeholder="Tell us more..." className="min-h-[150px]" />
                        </div>
                        <Button type="submit">Submit Feedback</Button>
                    </form>
                </CardContent>
           </Card>
        </div>
      </main>
    </div>
  );
}
