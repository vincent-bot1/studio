
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, ArrowLeft, Rocket, Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const CodeBlock = ({ command }: { command: string }) => {
    const { toast } = useToast();

    const handleCopy = () => {
        navigator.clipboard.writeText(command);
        toast({
            title: "Copied to clipboard!",
            description: command,
        });
    };

    return (
        <div className="bg-muted p-4 rounded-lg font-mono text-sm text-foreground flex items-center justify-between">
            <code>{command}</code>
            <Button variant="ghost" size="sm" onClick={handleCopy}>Copy</Button>
        </div>
    );
};

export default function DeploymentGuidePage() {
    const router = useRouter();

    const steps = [
        {
            title: "Install Firebase CLI",
            description: "You need the Firebase Command Line Interface (CLI) to deploy your app. Open your computer's terminal and run this command. If you've done this before, you can skip this step.",
            command: "npm install -g firebase-tools"
        },
        {
            title: "Login to Firebase",
            description: "Next, you need to securely log in to your Firebase account from the terminal. This command will open a browser window for you to sign in.",
            command: "firebase login"
        },
        {
            title: "Initialize Hosting",
            description: "Connect your local project to Firebase. This command will guide you. Make sure to select your Firebase project and choose 'App Hosting' when asked.",
            command: "firebase init hosting"
        },
        {
            title: "Deploy Your Website!",
            description: "This is the final command! It will build your app and launch it to the public web. After it's done, it will give you your live website URL.",
            command: "firebase deploy"
        }
    ];

  return (
    <div className="max-w-2xl mx-auto py-8">
       <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Settings
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2"><Rocket />Your Launch Checklist</CardTitle>
          <CardDescription>Follow these steps to publish your website and make it live for everyone.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">

            <div className="space-y-6">
                {steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">{index + 1}</div>
                            {index < steps.length -1 && <div className="w-px h-full bg-border flex-grow mt-2"></div>}
                        </div>
                        <div className="flex-1 space-y-3 pb-6">
                            <h3 className="font-semibold text-lg">{step.title}</h3>
                            <p className="text-muted-foreground text-sm">{step.description}</p>
                            <CodeBlock command={step.command} />
                        </div>
                    </div>
                ))}
            </div>

            <Separator />

            <div className="p-4 bg-green-500/10 rounded-lg text-center space-y-2">
                 <Check className="h-8 w-8 mx-auto text-green-600"/>
                <h3 className="font-semibold">You are ready for launch!</h3>
                <p className="text-sm text-muted-foreground">Once you run `firebase deploy`, your site will be live. You can then add your domain to your GitHub repository.</p>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
