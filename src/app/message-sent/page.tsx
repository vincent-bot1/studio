
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function MessageSentPage() {
    return (
        <div className="flex items-center justify-center py-12">
            <Card className="mx-auto max-w-md w-full">
                <CardHeader className="text-center">
                    <CheckCircle className="h-16 w-16 mx-auto text-green-500" />
                    <CardTitle className="text-2xl font-headline mt-4">Transaction Successful!</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-6">
                    <p className="text-lg text-muted-foreground">
                        You have successfully transferred the exact amount to Kenya Classifieds.
                    </p>
                    <p className="text-sm">
                        Details regarding your delivery will be sent to your email and phone number shortly.
                    </p>
                    <Button asChild className="w-full">
                        <Link href="/">Back to Home</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
