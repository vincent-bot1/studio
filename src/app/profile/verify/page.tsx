
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Camera, CheckCircle, Loader2, Video, XCircle } from "lucide-react";
import { compareFacesForVerification } from "@/ai/flows/face-comparison-flow";

type User = {
  email: string;
  isVerified?: boolean;
};

// Helper to convert image URL to data URI
async function toDataURL(url: string): Promise<string> {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

export default function VerifyAccountPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [user, setUser] = useState<User | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{ isMatch: boolean; reason: string } | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
          variant: "destructive",
          title: "Camera Not Supported",
          description: "Your browser does not support camera access.",
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings.",
        });
      }
    };

    getCameraPermission();
    
    // Cleanup: stop video stream when component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);

  const handleCapture = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || !user) {
        toast({ variant: "destructive", title: "Error", description: "Could not capture image."});
        return;
    }

    setIsVerifying(true);
    setVerificationResult(null);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(video, 0, 0, canvas.width, canvas.height);

    const selfieImageDataUri = canvas.toDataURL('image/jpeg');
    const profileImageUrl = `https://i.pravatar.cc/150?u=${user.email}`;

    try {
        const profileImageDataUri = await toDataURL(profileImageUrl);

        const result = await compareFacesForVerification({
            profileImageDataUri,
            selfieImageDataUri,
        });

        if (result.isMatch) {
            const updatedUser = { ...user, isVerified: true };
            localStorage.setItem("user", JSON.stringify(updatedUser));
            setUser(updatedUser);
            // Trigger storage event to update header etc.
            window.dispatchEvent(new Event("storage"));
        }

        setVerificationResult(result);
        toast({
            title: result.isMatch ? "Verification Successful!" : "Verification Failed",
            description: result.reason,
            variant: result.isMatch ? "default" : "destructive",
        });

    } catch (error) {
        console.error("Verification failed:", error);
        toast({
            variant: "destructive",
            title: "Verification Error",
            description: "An unexpected error occurred during verification. Please try again.",
        });
    } finally {
        setIsVerifying(false);
    }
  }, [user, toast]);
  
  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const getInitials = (email: string) => {
    const name = email.split('@')[0];
    return name.charAt(0).toUpperCase();
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Profile
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Account Verification</CardTitle>
          <CardDescription>Verify your identity by taking a selfie. We'll compare it with your profile picture.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
            <Avatar className="h-16 w-16">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} alt={user.email} />
              <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">Your Profile Picture</p>
              <p className="text-sm text-muted-foreground">This is the image we'll use for comparison.</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-semibold">Live Selfie Capture</p>
            <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center border-2 border-dashed relative overflow-hidden">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
                {!hasCameraPermission && (
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white p-4">
                        <Video className="h-10 w-10 mb-2"/>
                        <p className="font-semibold text-lg">Camera Access Needed</p>
                        <p className="text-center text-sm">Please allow camera access in your browser to proceed.</p>
                    </div>
                )}
            </div>
          </div>

          {verificationResult && (
            <Alert variant={verificationResult.isMatch ? "default" : "destructive"} className={verificationResult.isMatch ? 'bg-green-500/10 border-green-500/30' : ''}>
                {verificationResult.isMatch ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <AlertTitle>{verificationResult.isMatch ? "Verified!" : "Not Verified"}</AlertTitle>
                <AlertDescription>
                    {verificationResult.reason}
                </AlertDescription>
            </Alert>
          )}
          
          {user.isVerified ? (
            <div className="text-center p-4 bg-green-500/10 text-green-700 rounded-lg font-medium flex items-center justify-center gap-2">
                <CheckCircle className="h-5 w-5"/> Your account is already verified.
            </div>
          ) : (
            <Button onClick={handleCapture} disabled={!hasCameraPermission || isVerifying} size="lg" className="w-full">
              {isVerifying ? (
                  <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                  </>
              ) : (
                  <>
                      <Camera className="mr-2 h-4 w-4" />
                      Capture & Verify
                  </>
              )}
            </Button>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
