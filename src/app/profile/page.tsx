
"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { ShieldCheck, CheckCircle, Wallet, Settings, Star, MessageSquare, Loader2, Frown, Edit, UserX, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Ad, Review, User } from "@/lib/types";
import { getAdsByUser } from "@/services/ads.service";
import { getReviewsByUser, createReview } from "@/services/reviews.service";
import AdCard from "@/components/ad-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { findOrCreateUser } from "@/services/users.service";

type LoggedInUser = {
  email: string;
  isVerified?: boolean;
};


const reviewSchema = z.object({
    reviewedUserEmail: z.string().email("Please enter a valid email for the user you are reviewing."),
    rating: z.coerce.number().min(1).max(5),
    comment: z.string().min(10, "Review must be at least 10 characters.").max(500, "Review must be less than 500 characters."),
});


function StarRating({ rating, setRating, readOnly = false }: { rating: number, setRating?: (rating: number) => void, readOnly?: boolean }) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`h-6 w-6 ${rating >= star ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} ${!readOnly ? 'cursor-pointer' : ''}`}
                    onClick={() => !readOnly && setRating?.(star)}
                />
            ))}
        </div>
    );
}

function PrivateProfileView({ user }: { user: LoggedInUser }) {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const [userAds, setUserAds] = useState<Ad[]>([]);
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  
  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      reviewedUserEmail: "",
      rating: 0,
      comment: "",
    },
  });
  
  const fetchData = async (email: string) => {
      startTransition(async () => {
          const [ads, reviews] = await Promise.all([
              getAdsByUser(email),
              getReviewsByUser(email),
          ]);
          setUserAds(ads);
          setUserReviews(reviews);
      });
  };

  useEffect(() => {
    fetchData(user.email);
  }, [user.email]);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    // This will trigger the effect in the main component to redirect
    window.dispatchEvent(new Event("storage"));
  };
  
  const onReviewSubmit = async (values: z.infer<typeof reviewSchema>) => {
      if (user.email === values.reviewedUserEmail) {
          toast({ title: "You cannot review yourself.", variant: "destructive"});
          return;
      }
      
      try {
        await createReview({ ...values, reviewerEmail: user.email });
        toast({ title: "Review submitted!", description: "Thank you for your feedback."});
        form.reset();
        // Optionally, close the popover here if you can control its open state
      } catch (error) {
          console.error("Failed to submit review", error);
          toast({ title: "Failed to submit review.", variant: "destructive"});
      }
  }

  const averageRating = userReviews.length > 0
    ? userReviews.reduce((acc, review) => acc + review.rating, 0) / userReviews.length
    : 0;
    
  const getInitials = (email: string) => {
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase();
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8 py-8">
      <div className="lg:col-span-1 space-y-8">
          <Card className="w-full">
          <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} alt={user.email} />
              <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
              </Avatar>
              <CardTitle className="text-2xl font-headline flex items-center gap-2">
              {user.email}
              {user.isVerified && (
                  <Badge className="bg-green-500 hover:bg-green-600 text-white">
                  <CheckCircle className="h-4 w-4 mr-1.5"/>
                  Verified
                  </Badge>
              )}
              </CardTitle>
               <div className="flex items-center gap-2 mt-2">
                  <StarRating rating={averageRating} readOnly />
                  <span className="text-sm text-muted-foreground">({userReviews.length} reviews)</span>
              </div>
          </CardHeader>
          <CardContent className="space-y-4">
              <Button asChild variant="outline" className="w-full" disabled={user.isVerified}>
              <Link href="/profile/verify">
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  {user.isVerified ? "Account Verified" : "Verify Account"}
              </Link>
              </Button>
              
              <Popover>
                  <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full"><Edit className="mr-2 h-4 w-4" /> Leave a Review</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80">
                       <Form {...form}>
                          <form onSubmit={form.handleSubmit(onReviewSubmit)} className="space-y-4">
                              <CardTitle className="text-lg font-headline">Leave a Review</CardTitle>
                              <FormField
                                  control={form.control}
                                  name="reviewedUserEmail"
                                  render={({ field }) => (
                                      <FormItem>
                                          <FormLabel>User&apos;s Email</FormLabel>
                                          <FormControl>
                                              <Input placeholder="seller@example.com" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                      </FormItem>
                                  )}
                              />
                               <FormField
                                  control={form.control}
                                  name="rating"
                                  render={({ field }) => (
                                      <FormItem>
                                          <FormLabel>Rating</FormLabel>
                                          <FormControl>
                                              <StarRating rating={field.value} setRating={(r) => field.onChange(r)} />
                                          </FormControl>
                                          <FormMessage />
                                      </FormItem>
                                  )}
                              />
                              <FormField
                                  control={form.control}
                                  name="comment"
                                  render={({ field }) => (
                                      <FormItem>
                                          <FormLabel>Comment</FormLabel>
                                          <FormControl>
                                              <Textarea placeholder="Share your experience..." {...field} />
                                          </FormControl>
                                          <FormMessage />
                                      </FormItem>
                                  )}
                              />
                              <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
                                  {form.formState.isSubmitting && <Loader2 className="animate-spin mr-2"/>}
                                  Submit Review
                              </Button>
                          </form>
                       </Form>
                  </PopoverContent>
              </Popover>

              <Separator />

              <Button asChild variant="ghost" className="w-full justify-start">
                  <Link href="/profile/settings">
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                  </Link>
              </Button>
              
              <Separator />
              
              <div className="space-y-4">
                  <div className="flex items-center gap-3">
                      <Wallet className="h-5 w-5 text-primary"/>
                      <h3 className="font-semibold text-lg">Mobile Money</h3>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobile-money">Your Safaricom Number</Label>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                        <span className="font-mono text-foreground">0712 345 678</span>
                        <Button variant="link" className="h-auto p-0" disabled>Change</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">This number is private and only visible to you. Linking feature coming soon!</p>
                  </div>
              </div>
              
              <div className="space-y-4">
                  <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-primary"/>
                      <h3 className="font-semibold text-lg">Credit/Debit Card</h3>
                  </div>
                  <div className="space-y-2 text-center p-4 border-2 border-dashed rounded-lg">
                      <p className="text-muted-foreground text-sm">No card on file.</p>
                      <Button variant="secondary" disabled>Link New Card</Button>
                      <p className="text-xs text-muted-foreground mt-2">Secure card integration coming soon!</p>
                  </div>
              </div>

          </CardContent>
          <CardFooter>
              <Button variant="outline" className="w-full" onClick={handleSignOut}>
              Sign Out
              </Button>
          </CardFooter>
          </Card>
      </div>

      <div className="lg:col-span-2 space-y-8">
          <Card>
              <CardHeader>
                  <CardTitle className="font-headline">My Ads ({userAds.length})</CardTitle>
                  <CardDescription>The ads you have posted on the platform.</CardDescription>
              </CardHeader>
              <CardContent>
                  {isPending ? (
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <Skeleton className="h-60 w-full" />
                          <Skeleton className="h-60 w-full" />
                      </div>
                  ) : userAds.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {userAds.map(ad => <AdCard key={ad.id} ad={ad} />)}
                      </div>
                  ) : (
                      <div className="text-center py-8">
                          <p className="text-muted-foreground">You haven&apos;t posted any ads yet.</p>
                          <Button asChild className="mt-4">
                              <Link href="/post-ad">Post Your First Ad</Link>
                          </Button>
                      </div>
                  )}
              </CardContent>
          </Card>

           <Card>
              <CardHeader>
                  <CardTitle className="font-headline">My Reviews ({userReviews.length})</CardTitle>
                  <CardDescription>Feedback other users have left for you.</CardDescription>
              </CardHeader>
              <CardContent>
                   {isPending ? (
                       <div className="space-y-4">
                          <Skeleton className="h-20 w-full" />
                          <Skeleton className="h-20 w-full" />
                      </div>
                  ) : userReviews.length > 0 ? (
                      <div className="space-y-4">
                          {userReviews.map(review => (
                              <div key={review.id} className="p-4 border rounded-lg bg-muted/50">
                                  <div className="flex justify-between items-start">
                                      <div>
                                          <p className="font-semibold text-sm">{review.reviewerEmail}</p>
                                          <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                                      </div>
                                      <StarRating rating={review.rating} readOnly />
                                  </div>
                                  <p className="text-sm mt-2 text-foreground/80">{review.comment}</p>
                              </div>
                          ))}
                      </div>
                  ) : (
                      <div className="text-center py-8 text-muted-foreground">
                          <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                          <p>You have no reviews yet.</p>
                      </div>
                  )}
              </CardContent>
          </Card>
      </div>
    </div>
  )
}

function PublicProfileView({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition();
  const [userAds, setUserAds] = useState<Ad[]>([]);
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const { toast } = useToast();

  const fetchData = async (email: string) => {
    startTransition(async () => {
      const [ads, reviews] = await Promise.all([
        getAdsByUser(email),
        getReviewsByUser(email),
      ]);
      setUserAds(ads);
      setUserReviews(reviews);
    });
  };

  useEffect(() => {
    fetchData(user.email);
  }, [user.email]);

  const averageRating = userReviews.length > 0
    ? userReviews.reduce((acc, review) => acc + review.rating, 0) / userReviews.length
    : 0;

  const getInitials = (email: string) => {
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase();
  }

  const handleBlockUser = () => {
      toast({
          title: `User ${user.email} Blocked`,
          description: "This feature is coming soon!",
          variant: "default",
      })
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8 py-8">
      <div className="lg:col-span-1 space-y-8">
        <Card className="w-full">
          <CardHeader className="items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} alt={user.email} />
              <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              {user.email}
              {user.isVerified && (
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                  <CheckCircle className="h-4 w-4 mr-1.5"/> Verified
                </Badge>
              )}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={averageRating} readOnly />
              <span className="text-sm text-muted-foreground">({userReviews.length} reviews)</span>
            </div>
          </CardHeader>
           <CardContent>
                <Button onClick={handleBlockUser} variant="outline" className="w-full">
                    <UserX className="mr-2 h-4 w-4" />
                    Block User
                </Button>
           </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Ads by {user.email} ({userAds.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Skeleton className="h-60 w-full" />
                  <Skeleton className="h-60 w-full" />
              </div>
            ) : userAds.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {userAds.map(ad => <AdCard key={ad.id} ad={ad} />)}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">This user has no active ads.</p>
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Reviews for {user.email} ({userReviews.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {isPending ? (
              <div className="space-y-4">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
              </div>
            ) : userReviews.length > 0 ? (
              <div className="space-y-4">
                {userReviews.map(review => (
                  <div key={review.id} className="p-4 border rounded-lg bg-muted/50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-sm">{review.reviewerEmail}</p>
                        <p className="text-xs text-muted-foreground">{new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                      <StarRating rating={review.rating} readOnly />
                    </div>
                    <p className="text-sm mt-2 text-foreground/80">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-8 w-8 mx-auto mb-2" />
                <p>This user has no reviews yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const publicUserEmail = searchParams.get("user");
  
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);
  const [publicUser, setPublicUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setLoggedInUser(JSON.parse(storedUser));
    }
    
    const handleStorageChange = () => {
        const storedUser = localStorage.getItem("user");
        setLoggedInUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    async function fetchPublicUser() {
      if (!publicUserEmail) {
        setIsLoading(false);
        return;
      }
      
      try {
        setIsLoading(true);
        const user = await findOrCreateUser(publicUserEmail);
        if (user) {
          setPublicUser(user);
        } else {
          setError("User not found.");
        }
      } catch (e) {
        setError("Failed to fetch user data.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchPublicUser();

  }, [publicUserEmail]);

  useEffect(() => {
      // If we're not looking at a public profile and we're not logged in, redirect to login
      if (!publicUserEmail && !loggedInUser) {
          router.push("/login");
      }
  }, [loggedInUser, publicUserEmail, router]);


  if (isLoading) {
      return (
          <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
          </div>
      );
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">{error}</div>;
  }
  
  if (publicUserEmail && publicUser) {
    return <PublicProfileView user={publicUser} />;
  }

  if (loggedInUser) {
    return <PrivateProfileView user={loggedInUser} />;
  }
  
  // This state should ideally not be reached due to the useEffect redirect.
  // It's a fallback.
  return (
    <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  );
}
