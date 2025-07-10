
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { ShieldCheck, CheckCircle, Wallet, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type User = {
  email: string;
  isVerified?: boolean;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        router.push("/login");
      }
    };

    handleStorageChange(); // Initial load
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, [router]);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };

  if (!user) {
    return null; // Or a loading spinner
  }

  const getInitials = (email: string) => {
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase();
  }

  return (
      <div className="flex items-center justify-center py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} alt={user.email} />
              <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl font-headline flex items-center gap-2">
              {user.email}
              {user.isVerified && (
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                  <CheckCircle className="h-4 w-4 mr-1.5"/>
                  Verified
                </Badge>
              )}
            </CardTitle>
            <CardDescription>Welcome back to Kenya Classifieds!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
                <h3 className="font-semibold mb-2">My Ads</h3>
                <p className="text-muted-foreground">You have not posted any ads yet.</p>
            </div>
             <Button asChild variant="outline" className="w-full" disabled={user.isVerified}>
              <Link href="/profile/verify">
                <ShieldCheck className="mr-2 h-4 w-4" />
                {user.isVerified ? "Account Verified" : "Verify Account"}
              </Link>
            </Button>
            
            <Separator />

             <div className="space-y-4">
                 <Button asChild variant="ghost" className="w-full justify-start">
                  <Link href="/profile/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </Button>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <Wallet className="h-5 w-5 text-primary"/>
                    <h3 className="font-semibold text-lg">Mobile Money</h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile-money">Mobile Money Number</Label>
                  <div className="flex gap-2">
                    <Input id="mobile-money" placeholder="e.g., 254712345678" disabled/>
                    <Button disabled>Link Account</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">This feature is coming soon!</p>
                </div>
            </div>

          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" onClick={handleSignOut}>
              Sign Out
            </Button>
          </CardFooter>
        </Card>
      </div>
  );
}
