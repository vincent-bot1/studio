
import Link from 'next/link';
import Image from 'next/image';
import type { Ad } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, MapPin, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface AdCardProps {
  ad: Ad;
}

export default function AdCard({ ad }: AdCardProps) {
  return (
    <Link href={`/ad/${ad.id.split('-')[0]}`}>
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
        <CardHeader className="p-0">
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={ad.images[0]}
              alt={ad.title}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint="secondhand product"
            />
            <div className="absolute top-2 right-2 flex flex-col gap-2 items-end">
              {ad.isPremium && (
                <Badge className="bg-amber-400 text-amber-900 hover:bg-amber-500 pointer-events-none z-10">
                  <Star className="h-4 w-4 mr-1.5" />
                  Premium
                </Badge>
              )}
              {ad.sellerIsVerified && (
                <Badge className="bg-green-500 text-white hover:bg-green-600 pointer-events-none z-10">
                  <CheckCircle className="h-4 w-4 mr-1.5" />
                  Verified Seller
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg font-semibold font-headline leading-tight mb-2 h-12 line-clamp-2 group-hover:text-primary transition-colors">{ad.title}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1.5" />
            <span>{ad.location}</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 bg-muted/50">
          <p className="text-lg font-bold text-primary">
            KES {ad.price.toLocaleString()}
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
