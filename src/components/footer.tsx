import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl font-headline">Kenya Classifieds</span>
            </Link>
            <p className="text-muted-foreground text-sm">Your trusted marketplace for second-hand goods in Kenya.</p>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/post-ad" className="text-muted-foreground hover:text-primary transition-colors">Post an Ad</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Legal</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Contact Us</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">Contact Page</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Kenya Classifieds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
