
"use client";

import Link from 'next/link';
import { ShoppingBag, Search, User, Settings, AlertCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from 'next/navigation';
import { usePathname, useSearchParams } from 'next/navigation';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Handle search input changes
  const handleSearch = (query: string) => {
    // For this example, we'll just navigate to the home page with a search query.
    // In a real app, you might want more sophisticated search routing.
    router.push(`/?q=${encodeURIComponent(query)}`);
  };

  useEffect(() => {
    // Check if user is logged in from localStorage
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);

    const handleStorageChange = () => {
      const user = localStorage.getItem("user");
      setIsLoggedIn(!!user);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    router.push("/");
  };


  return (
    <header className="bg-card/95 backdrop-blur-sm border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl font-headline">Kenya Classifieds</span>
            </Link>
          </div>

          <div className="flex-1 flex justify-center px-8">
            <div className="w-full max-w-lg relative">
              <form onSubmit={(e) => {
                e.preventDefault();
                const query = e.currentTarget.search.value;
                handleSearch(query);
              }}>
                <Input
                  name="search"
                  type="search"
                  placeholder="Search for items..."
                  className="pl-10 w-full"
                  defaultValue={searchParams.get('q') || ''}
                />
              </form>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button asChild>
              <Link href="/post-ad">Post Ad</Link>
            </Button>
            {isLoggedIn ? (
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                    <span className="sr-only">User Profile</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/profile')}>Profile</DropdownMenuItem>
                   <DropdownMenuItem onClick={() => router.push('/profile/settings')}>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/admin')}>
                    <Shield className="mr-2 h-4 w-4" />
                    Admin Panel
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/report-problem')}>
                    <AlertCircle className="mr-2 h-4 w-4" />
                    Report Problem
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                 <Button variant="ghost" asChild>
                    <Link href="/login">
                      Login
                    </Link>
                 </Button>
                 <Button variant="outline" asChild>
                    <Link href="/signup">
                      Sign Up
                    </Link>
                 </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
