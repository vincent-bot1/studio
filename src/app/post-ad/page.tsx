
"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, UploadCloud, Wand2, Star } from "lucide-react";
import { generateImageForAd } from "@/ai/flows/generate-image-flow";
import { generateDescriptionForAd } from "@/ai/flows/generate-description-flow";
import { createAd } from "@/services/ads.service";
import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { Switch } from "@/components/ui/switch";
import { useRouter } from "next/navigation";

// Mock data for filters - this can be moved to a database later
const categories = ['Phones', 'Furniture', 'Electronics', 'Vehicles', 'Fashion', 'Other'];
const locations = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'];


const formSchema = z.object({
  title: z.string().min(5, {
    message: "Title must be at least 5 characters.",
  }),
  description: z.string().min(20, {
    message: "Description must be at least 20 characters.",
  }),
  price: z.coerce.number().min(1, {
    message: "Price must be a positive number.",
  }),
  category: z.string({ required_error: "Please select a category." }),
  location: z.string({ required_error: "Please select a location." }),
  sellerPhone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  isPremium: z.boolean().default(false),
});

type User = {
  email: string;
  isVerified?: boolean;
}

export default function PostAdPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
        toast({
            title: "Authentication Required",
            description: "You must be logged in to post an ad.",
            variant: "destructive",
        });
        router.push('/login');
    }
  }, [router, toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      sellerPhone: "",
      isPremium: false,
    },
  });

  const adTitle = useWatch({ control: form.control, name: 'title' });

  const handleGenerateDescription = useCallback(async () => {
    if (!adTitle) {
      toast({
        variant: "destructive",
        title: "Title is missing",
        description: "Please enter a title before generating a description.",
      });
      return;
    }
    setIsGeneratingDesc(true);
    try {
      const result = await generateDescriptionForAd(adTitle);
      if (result?.description) {
        form.setValue("description", result.description, { shouldValidate: true });
        toast({
          title: "Description Generated!",
          description: "The AI has created a description for your ad.",
        });
      }
    } catch (error) {
      console.error("Failed to generate description:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error generating the ad description. Please try again.",
      });
    } finally {
      setIsGeneratingDesc(false);
    }
  }, [adTitle, form, toast]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
     if (!user) {
        toast({ variant: 'destructive', title: 'Not logged in', description: 'You must be logged in.' });
        return;
    }
    setIsSubmitting(true);
    setIsGeneratingImage(true);
    setGeneratedImage(null);
    try {
      const imageResult = await generateImageForAd(values.title);
      const imageUrl = imageResult?.imageUrl || 'https://placehold.co/600x400.png';
      
      setGeneratedImage(imageUrl);
      
      const adData = {
        ...values,
        images: [imageUrl],
        sellerIsVerified: user?.isVerified || false,
        sellerEmail: user.email,
      }
      
      await createAd(adData);

      toast({
        title: "Ad Submitted!",
        description: "Your ad has been successfully submitted for review.",
      });
      form.reset();
      setGeneratedImage(null);
      router.push('/profile');

    } catch (error) {
      console.error("Failed to generate image or submit ad:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your ad. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setIsGeneratingImage(false);
    }
  }
  
  const isLoading = isSubmitting || isGeneratingDesc || isGeneratingImage;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create a New Ad</CardTitle>
          <CardDescription>Fill in the details below to post your item for sale.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ad Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Slightly Used iPhone 13" {...field} disabled={isLoading}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center justify-between">
                      <span>Description</span>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleGenerateDescription} 
                        disabled={!adTitle || isLoading}
                        className="text-primary hover:text-primary -mr-2"
                      >
                        {isGeneratingDesc ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-2"/>
                        ) : (
                          <Wand2 className="h-4 w-4 mr-2" />
                        )}
                        Generate with AI
                      </Button>
                    </FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your item in detail..." className="min-h-[120px]" {...field} disabled={isLoading}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (KES)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 25000" {...field} disabled={isLoading}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="sellerPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="e.g., 254712345678" {...field} disabled={isLoading}/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((cat) => (
                             <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your location" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {locations.map((loc) => (
                             <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="isPremium"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 bg-muted/50">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base flex items-center gap-2">
                        <Star className="h-4 w-4 text-amber-500" />
                        Make this ad premium
                      </FormLabel>
                      <FormDescription>
                        Your ad will be displayed 5x more than normal posts.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={isLoading}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
                
              <div>
                <FormLabel>Ad Image</FormLabel>
                <div className="mt-2 aspect-video w-full bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
                  {isGeneratingImage ? (
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-8 w-8 animate-spin" />
                      <p>Generating your ad image...</p>
                    </div>
                  ) : generatedImage ? (
                     <div className="relative w-full h-full rounded-lg overflow-hidden">
                       <Image src={generatedImage} alt="Generated ad image" layout="fill" objectFit="cover" />
                     </div>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <UploadCloud className="mx-auto h-12 w-12" />
                      <p className="mt-2 text-sm">An image will be generated automatically based on your ad title.</p>
                      <p className="text-xs text-muted-foreground/80">This happens when you click Submit.</p>
                    </div>
                  )}
                </div>
                <FormDescription className="mt-2">We use AI to create a stunning image for your listing. You can upload your own images after submission.</FormDescription>
              </div>


              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Submitting...' : 'Submit Ad'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
