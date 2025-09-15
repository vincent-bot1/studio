
'use server';

import AdCard from '@/components/ad-card';
import type { Ad } from '@/lib/types';
import { getAds } from '@/services/ads.service';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Search, Handshake, Phone, Rocket } from 'lucide-react';
import Link from 'next/link';

// Mock data for filters - this can be moved to a database later
const categories = ['Phones', 'Furniture', 'Electronics', 'Vehicles', 'Fashion', 'Other'];
const locations = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'];

async function AdList({ searchQuery, category, location }: { searchQuery?: string; category?: string; location?: string }) {
  const allAds = await getAds();

  const filteredAds = allAds.filter((ad: Ad) => {
    const categoryMatch = !category || category === 'all' || ad.category === category;
    const locationMatch = !location || location === 'all' || ad.location === location;
    const searchMatch = !searchQuery || ad.title.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && locationMatch && searchMatch;
  });

  const sortedAds = filteredAds.sort((a, b) => {
    if (a.isPremium && !b.isPremium) return -1;
    if (!a.isPremium && b.isPremium) return 1;
    if (a.sellerIsVerified && !b.sellerIsVerified) return -1;
    if (!a.sellerIsVerified && b.sellerIsVerified) return 1;
    return 0; // Or some other default sort like date
  });

  if (sortedAds.length === 0) {
    return (
      <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
        <div className="text-center py-12">
          <h2 className="text-2xl font-headline font-semibold">No Ads Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your filters or search to find what you&apos;re looking for.</p>
        </div>
      </div>
    );
  }
  
  return (
     <>
      {sortedAds.map((ad) => (
        <AdCard ad={ad} key={ad.id} />
      ))}
     </>
  )
}

function AdListSkeleton() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
         <Card key={i}>
            <Skeleton className="aspect-video w-full" />
            <CardContent className="p-4 space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
            <CardContent className="p-4 pt-0">
               <Skeleton className="h-8 w-1/3" />
            </CardContent>
          </Card>
      ))}
    </>
  )
}

async function handleFilter(formData: FormData) {
  'use server';
  const category = formData.get('category') as string || 'all';
  const location = formData.get('location') as string || 'all';
  const currentQuery = formData.get('q') as string || '';
  
  const params = new URLSearchParams();
  if (currentQuery) params.set('q', currentQuery);
  if (category && category !== 'all') params.set('category', category);
  if (location && location !== 'all') params.set('location', location);

  redirect(`/?${params.toString()}`);
}


export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string, category?: string, location?: string }> }) {
  const params = await searchParams
  const searchQuery = params.q || '';
  const category = params.category || 'all';
  const location = params.location || 'all';
  
  // This is a workaround to allow form actions to re-render the page with new search params
  const key = `${searchQuery}-${category}-${location}`;
  

  return (
    <div className="space-y-12">
       <Card className="mb-8 bg-primary/10 border-primary/20">
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-3">
                    <Rocket className="text-primary h-6 w-6" />
                    Your Website is Ready to Launch!
                </CardTitle>
                <CardDescription>
                    This is a local preview of your application. To make it available to the public and get your shareable link for GitHub, follow the simple deployment guide.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/deployment-guide">
                        View Deployment Guide
                    </Link>
                </Button>
            </CardContent>
        </Card>

      <div 
        className="relative bg-cover bg-center rounded-lg overflow-hidden min-h-[400px] flex items-center justify-center text-center p-4"
        style={{ backgroundImage: "url('https://placehold.co/1280x400.png')" }}
        data-ai-hint="market street"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl w-full mx-auto">
          <h1 className="text-3xl md:text-5xl font-headline font-bold text-white mb-2">Find Your Next Deal in Kenya</h1>
          <p className="text-white/90 text-lg mb-8">The ultimate marketplace for new and second-hand goods.</p>
          
           <Card className="bg-background/80 backdrop-blur-sm border-0">
            <CardContent className="p-4">
              <form action={handleFilter} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                 <Select name="category" defaultValue={category}>
                  <SelectTrigger className="w-full text-base h-12">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select name="location" defaultValue={location}>
                  <SelectTrigger className="w-full text-base h-12">
                    <SelectValue placeholder="Filter by location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {locations.map((loc) => (
                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input type="hidden" name="q" value={searchQuery} />
                 <Button type="submit" size="lg" className="w-full h-12 text-base">Filter Ads</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <section className="text-center">
        <h2 className="text-3xl font-headline font-bold mb-4">How It Works</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">Buying and selling on our platform is simple, secure, and fast. Follow these three easy steps to get started.</p>
        <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-card border rounded-lg">
                <Search className="h-10 w-10 text-primary mx-auto mb-4"/>
                <h3 className="text-xl font-semibold font-headline mb-2">1. Find Your Item</h3>
                <p className="text-muted-foreground">Use our powerful search and filtering tools to browse thousands of listings and find exactly what you&apos;re looking for.</p>
            </div>
             <div className="p-6 bg-card border rounded-lg">
                <Phone className="h-10 w-10 text-primary mx-auto mb-4"/>
                <h3 className="text-xl font-semibold font-headline mb-2">2. Contact the Seller</h3>
                <p className="text-muted-foreground">Contact sellers safely through our platform or via WhatsApp to ask questions and arrange a meeting.</p>
            </div>
             <div className="p-6 bg-card border rounded-lg">
                <Handshake className="h-10 w-10 text-primary mx-auto mb-4"/>
                <h3 className="text-xl font-semibold font-headline mb-2">3. Close the Deal</h3>
                <p className="text-muted-foreground">Meet the seller in a public place, inspect the item, and complete your purchase. Enjoy your new find!</p>
            </div>
        </div>
      </section>

      <div>
        <h2 className="text-3xl font-headline font-bold mb-6">Recent Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Suspense key={key} fallback={<AdListSkeleton />}>
               <AdList searchQuery={searchQuery} category={category} location={location} />
            </Suspense>
        </div>
      </div>
    </div>
  );
}
