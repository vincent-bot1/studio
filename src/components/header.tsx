
"use client";

import Link from 'next/link';
import { ShoppingBag, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export default function Header({ onSearch, showSearch = true }: HeaderProps) {
  return (
    <header className="bg-card border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <ShoppingBag className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl font-headline">Kenya Classifieds</span>
            </Link>
          </div>

          {showSearch && onSearch && (
            <div className="flex-1 flex justify-center px-8">
              <div className="w-full max-w-lg relative">
                <Input
                  type="search"
                  placeholder="Search for items..."
                  className="pl-10 w-full"
                  onChange={(e) => onSearch(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Button asChild>
              <Link href="/post-ad">Post Ad</Link>
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">User Profile</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
