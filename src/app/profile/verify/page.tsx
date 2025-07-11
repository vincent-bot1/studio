
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function VerifyAccountPage() {
  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Profile
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Account Verification</CardTitle>
          <CardDescription>This feature is temporarily disabled.</CardDescription>
        </CardHeader>
        <CardContent>
           <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Feature Not Available</AlertTitle>
              <AlertDescription>
                The AI-powered identity verification system is currently unavailable. We are working to bring it back online as soon as possible. Please check back later.
              </AlertDescription>
            </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
