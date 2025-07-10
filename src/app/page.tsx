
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
import { Card, CardContent } from '@/components/ui/card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { redirect } from 'next/navigation';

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

  // Sort ads to show premium, then verified sellers first
  const sortedAds = filteredAds.sort((a, b) => {
    const aScore = (a.isPremium ? 10 : 0) + (a.sellerIsVerified ? 5 : 0);
    const bScore = (b.isPremium ? 10 : 0) + (b.sellerIsVerified ? 5 : 0);
    return bScore - aScore;
  });

  // Duplicate premium ads to increase visibility
  const boostedAds: Ad[] = [];
  sortedAds.forEach(ad => {
    if (ad.isPremium) {
      for (let i = 0; i < 5; i++) {
        boostedAds.push({ ...ad, id: `${ad.id}-${i}` }); // Add unique key for React
      }
    } else {
      boostedAds.push(ad);
    }
  });


  if (boostedAds.length === 0) {
    return (
      <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
        <div className="text-center py-12">
          <h2 className="text-2xl font-headline font-semibold">No Ads Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your filters or search to find what you're looking for.</p>
        </div>
      </div>
    );
  }
  
  return (
     <>
      {boostedAds.map((ad) => (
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
  if (category !== 'all') params.set('category', category);
  if (location !== 'all') params.set('location', location);

  redirect(`/?${params.toString()}`);
}


export default async function Home({ searchParams }: { searchParams: { q?: string, category?: string, location?: string }}) {
  const searchQuery = searchParams.q || '';
  const category = searchParams.category || 'all';
  const location = searchParams.location || 'all';
  
  // This is a workaround to allow form actions to re-render the page with new search params
  const key = `${searchQuery}-${category}-${location}`;
  

  return (
    <div className="space-y-8">
      <div 
        className="relative bg-cover bg-center rounded-lg overflow-hidden min-h-[300px] flex items-center justify-center text-center p-4"
        style={{ backgroundImage: "url('https://placehold.co/1280x400.png')" }}
        data-ai-hint="market street"
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-headline font-bold text-white mb-2">Find Your Next Deal</h1>
          <p className="text-white/90 text-lg">Browse thousands of classified ads across Kenya.</p>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-4">
          <form action={handleFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
             <Select name="category" defaultValue={category}>
              <SelectTrigger className="w-full">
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
              <SelectTrigger className="w-full">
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
             <button type="submit" className="bg-primary text-primary-foreground h-10 px-4 py-2 rounded-md w-full md:col-span-2 lg:col-span-1">Filter</button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <Suspense key={key} fallback={<AdListSkeleton />}>
             <AdList searchQuery={searchQuery} category={category} location={location} />
          </Suspense>
      </div>
    </div>
  );
}
