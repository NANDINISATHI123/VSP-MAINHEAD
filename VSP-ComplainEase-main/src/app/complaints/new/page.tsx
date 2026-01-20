'use client';

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, Upload, LocateFixed, X, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import MapPlaceholder from "@/components/map-placeholder";
import { useToast } from "@/hooks/use-toast";
import { useComplaints } from "@/hooks/use-complaints";
import { useAuth } from "@/hooks/use-auth";

type Location = {
  lat: number;
  lng: number;
}

const formSchema = z.object({
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  category: z.string().nonempty({ message: "Please select a category." }),
  imagePreview: z.string().nullable(),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }).nullable(),
});

type FormValues = z.infer<typeof formSchema>;


export default function NewComplaintPage() {
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();
  const router = useRouter();
  const { addComplaint } = useComplaints();
  const { currentUser } = useAuth();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
      category: "",
      imagePreview: null,
      location: null,
    },
  });

  const imagePreview = form.watch('imagePreview');
  const location = form.watch('location');

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024 * 5) { // 5MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 5MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('imagePreview', reader.result as string);
        toast({
          title: "Image Uploaded",
          description: "Your image has been successfully added.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    form.setValue('imagePreview', null);
    const input = document.getElementById('dropzone-file') as HTMLInputElement;
    if (input) {
      input.value = '';
    }
    toast({
        title: "Image Removed",
      });
  }

  const handleGetLocation = useCallback(() => {
    setLocationError(null);
    if (!navigator.geolocation) {
      const errorMsg = 'Geolocation is not supported by your browser.';
      setLocationError(errorMsg);
      toast({ variant: "destructive", title: "Geolocation Error", description: errorMsg });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        form.setValue('location', newLocation, { shouldValidate: true });
        if (location === null) {
            toast({ title: "Location Fetched", description: "Your current location has been found." });
        }
      },
      () => {
        const errorMsg = 'Unable to retrieve your location. Please enable location permissions.';
        setLocationError(errorMsg);
        toast({ variant: "destructive", title: "Geolocation Error", description: errorMsg });
      },
      { enableHighAccuracy: true }
    );
  }, [toast, form, location]);

  useEffect(() => {
    handleGetLocation();
  }, [handleGetLocation]);

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    if (!currentUser) {
      toast({ variant: "destructive", title: "Not Logged In", description: "You must be logged in to submit a complaint." });
      setIsSubmitting(false);
      return;
    }

    if (!data.location) {
      toast({ variant: "destructive", title: "Location Required", description: "Please wait for location to be fetched or enable permissions." });
      setIsSubmitting(false);
      return;
    }

    try {
      await addComplaint({
        description: data.description,
        category: data.category,
        imagePreview: data.imagePreview,
        location: data.location,
        userName: currentUser.name,
        userId: currentUser.id,
      });

      toast({
        title: "Complaint Submitted",
        description: "Thank you! Your complaint has been received.",
      });

      router.push('/dashboard');
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your complaint. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mx-auto grid max-w-4xl flex-1 auto-rows-max gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="outline" size="icon" className="h-7 w-7" type="button">
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Button>
          </Link>
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
            New Complaint
          </h1>
          <div className="hidden items-center gap-2 md:ml-auto md:flex">
            <Button variant="outline" size="sm" type="button" onClick={() => router.push('/dashboard')}>
                Discard
            </Button>
            <Button size="sm" type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit Complaint
            </Button>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
          <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Complaint Details</CardTitle>
                <CardDescription>
                  Provide a detailed description of the issue you are facing.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="E.g., Conveyor belt C-12 is making a loud grinding noise..."
                            className="min-h-32"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="maintenance">Maintenance</SelectItem>
                            <SelectItem value="safety">Safety</SelectItem>
                            <SelectItem value="equipment">Equipment</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Issue Media</CardTitle>
                <CardDescription>
                  Optionally, upload an image of the issue.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="imagePreview"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="grid gap-4">
                          {imagePreview ? (
                            <div className="relative group">
                              <Image
                                alt="Complaint image preview"
                                className="aspect-video w-full rounded-lg object-cover border"
                                height={300}
                                src={imagePreview}
                                width={600}
                              />
                              <Button
                                variant="destructive"
                                size="icon"
                                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={handleRemoveImage}
                                type="button"
                              >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Remove image</span>
                              </Button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center w-full">
                              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-muted/80">
                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                  <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span></p>
                                  <p className="text-xs text-muted-foreground">PNG, JPG, or GIF (MAX. 5MB)</p>
                                </div>
                                <Input 
                                  id="dropzone-file" 
                                  type="file" 
                                  className="hidden" 
                                  accept="image/png, image/jpeg, image/gif"
                                  onChange={handleImageChange}
                                />
                              </label>
                            </div> 
                          )}
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
            <Card>
              <CardHeader className="flex flex-row justify-between items-center">
                <div>
                  <CardTitle>Location</CardTitle>
                  <CardDescription>
                    Location is automatically detected.
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={handleGetLocation} title="Get current location" type="button">
                  <LocateFixed className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent>
                  <MapPlaceholder location={location} />
                  {locationError && (
                      <p className="text-sm text-destructive mt-2">{locationError}</p>
                  )}
                  {!location && !locationError && (
                    <p className="text-sm text-muted-foreground mt-2">Attempting to fetch location...</p>
                  )}
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 md:hidden">
          <Button variant="outline" size="sm" type="button" onClick={() => router.push('/dashboard')}>
                Discard
          </Button>
          <Button size="sm" type="submit" disabled={isSubmitting}>
             {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
             Submit Complaint
          </Button>
        </div>
      </form>
    </Form>
  );
}
