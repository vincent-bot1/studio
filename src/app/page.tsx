
"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import AdCard from '@/components/ad-card';
import { ads, categories, locations } from '@/lib/mock-data';
import type { Ad } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';

export default function Home() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState('all');
  const [location, setLocation] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filteredAds = useMemo(() => {
    return ads.filter((ad: Ad) => {
      const categoryMatch = category === 'all' || ad.category === category;
      const locationMatch = location === 'all' || ad.location === location;
      const searchMatch = searchQuery === '' || ad.title.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && locationMatch && searchMatch;
    });
  }, [category, location, searchQuery]);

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={category} onValueChange={setCategory}>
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
            <Select value={location} onValueChange={setLocation}>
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
          </div>
        </CardContent>
      </Card>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredAds.length > 0 ? (
            filteredAds.map((ad, i) => (
              <motion.div
                key={ad.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <AdCard ad={ad} />
              </motion.div>
            ))
          ) : (
            <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
              <div className="text-center py-12">
                <h2 className="text-2xl font-headline font-semibold">No Ads Found</h2>
                <p className="text-muted-foreground mt-2">Try adjusting your filters or search to find what you're looking for.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
