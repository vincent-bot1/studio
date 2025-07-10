
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function SettingsPage() {
  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto py-8">
       <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Profile
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Settings</CardTitle>
          <CardDescription>Manage your account settings and preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <h3 className="font-semibold">General</h3>
                <p className="text-muted-foreground text-sm">More settings coming soon!</p>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
                 <h3 className="font-semibold">Support</h3>
                 <p className="text-sm text-muted-foreground">Having issues? Report a problem and our team will look into it.</p>
                 <Button asChild variant="outline">
                    <Link href="/report-problem">
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Report a Problem
                    </Link>
                 </Button>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
