
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Building, MapPin, Target, Handshake, ShieldCheck, Phone, Truck, Users } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl md:text-4xl font-headline">About Kenya Classifieds</CardTitle>
          <p className="text-muted-foreground text-lg">Connecting Communities, Creating Opportunities.</p>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
             <Image
                src="https://placehold.co/1200x600.png"
                alt="Nairobi Skyline"
                fill
                className="object-cover"
                data-ai-hint="kenyan market"
              />
          </div>
         
          <div className="space-y-10 text-foreground/90">
            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-3">
                <Target className="h-7 w-7 text-primary" />
                Our Mission
              </h2>
              <p className="text-lg leading-relaxed">
                Our mission is to empower every Kenyan by creating a safe, simple, and effective online marketplace. We are dedicated to connecting people, fostering local commerce, and building a sustainable future where second-hand doesn&apos;t mean second-best.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-headline font-semibold flex items-center gap-3 mb-4">
                <Handshake className="h-7 w-7 text-primary" />
                Our Values
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-muted/50 rounded-lg text-center">
                  <ShieldCheck className="h-8 w-8 mx-auto mb-2 text-primary"/>
                  <h3 className="font-semibold text-lg mb-1">Trust & Safety</h3>
                  <p className="text-sm text-muted-foreground">Your security is our top priority. We use AI-powered tools and user verification to create a safe trading environment for everyone.</p>
                </div>
                 <div className="p-4 bg-muted/50 rounded-lg text-center">
                  <Users className="h-8 w-8 mx-auto mb-2 text-primary"/>
                  <h3 className="font-semibold text-lg mb-1">Community First</h3>
                  <p className="text-sm text-muted-foreground">Built for Kenyans, by Kenyans. We understand the local market and are committed to serving the needs of our community.</p>
                </div>
                 <div className="p-4 bg-muted/50 rounded-lg text-center">
                  <Truck className="h-8 w-8 mx-auto mb-2 text-primary"/>
                   <h3 className="font-semibold text-lg mb-1">Convenience</h3>
                  <p className="text-sm text-muted-foreground">From easy ad posting to optional delivery services, we strive to make buying and selling as hassle-free as possible.</p>
                </div>
              </div>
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
