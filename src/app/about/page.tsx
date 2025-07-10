
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Building, MapPin, Target, Handshake, ShieldCheck, Phone, Truck } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl md:text-4xl font-headline">About Kenya Classifieds</CardTitle>
          <p className="text-muted-foreground text-lg">Your trusted partner in buying and selling.</p>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
             <Image
                src="https://placehold.co/1200x600.png"
                alt="Nairobi Skyline"
                fill
                className="object-cover"
                data-ai-hint="city skyline"
              />
          </div>
         
          <div className="space-y-10 text-foreground/90">
            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-3">
                <Target className="h-7 w-7 text-primary" />
                Our Mission
              </h2>
              <p className="text-lg leading-relaxed">
                At Kenya Classifieds, our mission is to create a safe, simple, and effective online marketplace for all Kenyans. We believe in connecting people and creating opportunities by providing a platform where anyone can easily buy and sell second-hand goods, find great deals, and contribute to a more sustainable economy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-4">
                <Handshake className="h-7 w-7 text-primary" />
                Our Values
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold text-lg flex items-center gap-2 mb-1"><ShieldCheck className="h-5 w-5"/>Trust & Safety</h3>
                  <p>We prioritize your security with features like our AI Scam Detector to ensure a safe trading environment.</p>
                </div>
                 <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-semibold text-lg mb-1">Community Focus</h3>
                  <p>We are built for Kenyans, by Kenyans, with a deep understanding of the local market and its needs.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-3">
                <Truck className="h-7 w-7 text-primary" />
                Delivery Services
              </h2>
              <p className="text-lg leading-relaxed">
                Need your item delivered? We've got you covered! We offer delivery services for your convenience. The payment for delivery depends on the product and the distance. Please get in touch with us to get a quote.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-3">
                <Building className="h-7 w-7 text-primary" />
                Our Office
              </h2>
              <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                <div className="flex items-start gap-4">
                  <MapPin className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                  <div>
                      <p className="font-semibold">Come say hi! We are located in Nairobi.</p>
                      <p className="text-muted-foreground">Seasons Area, Kasarani, Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                   <Phone className="h-7 w-7 text-primary mt-1 flex-shrink-0" />
                   <div>
                       <p className="font-semibold">Give us a call.</p>
                       <p className="text-muted-foreground">0721418238</p>
                   </div>
                </div>
              </div>
            </section>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
