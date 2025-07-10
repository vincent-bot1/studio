
'use server';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Ad } from '@/lib/types';
import { getAdById } from '@/services/ads.service';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { MapPin, Tag, MessageSquare, ShieldAlert, ShieldCheck, Loader2, CheckCircle, Eye, User } from 'lucide-react';
import { analyzeAdForScams } from '@/ai/flows/scam-detector-flow';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { id: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const id = params.id
  const ad = await getAdById(id);

  if (!ad) {
    return {
      title: 'Ad Not Found'
    }
  }

  const previousImages = (await parent).openGraph?.images || []
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9002';

  return {
    title: ad.title,
    description: ad.description,
    openGraph: {
      title: ad.title,
      description: ad.description,
      url: `${siteUrl}/ad/${ad.id}`,
      images: [
        {
          url: ad.images[0],
          width: 1200,
          height: 630,
          alt: ad.title,
        },
        ...previousImages,
      ],
    },
     twitter: {
      card: 'summary_large_image',
      title: ad.title,
      description: ad.description,
      images: [ad.images[0]],
    },
  }
}

async function AISafetyCheck({ title, description, price }: { title: string; description: string; price: number }) {
  const safetyCheck = await analyzeAdForScams({ title, description, price });

  if (!safetyCheck) return null;

  const isLikelyScam = safetyCheck.isLikelyScam;

  return (
    <Card className={isLikelyScam ? 'border-destructive bg-destructive/10' : 'border-green-500/20 bg-green-500/5'}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-headline">
          {isLikelyScam ? (
            <ShieldAlert className="h-5 w-5 text-destructive" />
          ) : (
            <ShieldCheck className="h-5 w-5 text-green-600" />
          )}
          AI Safety Check
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className={isLikelyScam ? 'text-destructive' : 'text-green-700'}>
          {safetyCheck.reason}
        </p>
      </CardContent>
    </Card>
  );
}

function AISafetyCheckSkeleton() {
  return (
     <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-headline">
          <Loader2 className="h-5 w-5 animate-spin" />
          AI Safety Check
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  )
}


export default async function AdDetailPage({ params }: { params: { id: string } }) {
  const ad = await getAdById(params.id);

  if (!ad) {
    notFound();
  }
  
  const whatsappLink = `https://wa.me/${ad.sellerPhone}?text=${encodeURIComponent(`Hi, I'm interested in your ad for "${ad.title}" on Kenya Classifieds.`)}`;

  return (
    <div className="grid md:grid-cols-5 gap-8">
      <div className="md:col-span-3">
        <Card>
          <CardContent className="p-4">
            <Carousel className="w-full">
              <CarouselContent>
                {ad.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-video relative rounded-lg overflow-hidden">
                      <Image 
                        src={img} 
                        alt={`${ad.title} - image ${index + 1}`} 
                        fill 
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 75vw"
                        data-ai-hint="product detail"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {ad.images.length > 1 && (
                <>
                  <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
                  <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
                </>
              )}
            </Carousel>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl lg:text-3xl font-headline">{ad.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                 <User className="h-4 w-4" />
                 <span>Sold by:</span>
                 <Link href={`/profile?user=${ad.sellerEmail}`} className="text-primary hover:underline font-medium">
                    {ad.sellerEmail}
                 </Link>
             </div>
             {ad.sellerIsVerified && (
                <Badge className="bg-green-500 hover:bg-green-600 text-white w-fit mt-2">
                  <CheckCircle className="h-4 w-4 mr-1.5"/>
                  Verified Seller
                </Badge>
              )}
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge variant="secondary" className="flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                {ad.category}
              </Badge>
              <Badge variant="secondary" className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {ad.location}
              </Badge>
               <Badge variant="secondary" className="flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5" />
                {ad.views.toLocaleString()} Views
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <p className="text-3xl font-bold text-primary">
                  KES {ad.price.toLocaleString()}
                </p>
              </div>

              <div>
                <h3 className="font-semibold font-headline mb-2">Description</h3>
                <p className="text-foreground/80 whitespace-pre-wrap">{ad.description}</p>
              </div>

              <Button asChild size="lg" className="w-full">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Contact Seller via WhatsApp
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Suspense fallback={<AISafetyCheckSkeleton />}>
          <AISafetyCheck title={ad.title} description={ad.description} price={ad.price} />
        </Suspense>

      </div>
    </div>
  );
}
