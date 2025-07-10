
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { reportProblem, ReportProblemOutput } from "@/ai/flows/report-problem-flow";

const formSchema = z.object({
  description: z.string().min(20, {
    message: "Please provide a detailed description of at least 20 characters.",
  }),
});

type User = {
  email: string;
};

export default function ReportProblemPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [reportResult, setReportResult] = useState<ReportProblemOutput | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setReportResult(null);
    try {
      const result = await reportProblem({
        description: values.description,
        userEmail: user?.email,
      });
      setReportResult(result);
      toast({
        title: "Report Submitted!",
        description: "Thank you for helping us improve our platform.",
      });
      form.reset();
    } catch (error) {
      console.error("Failed to submit report:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your report. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <AlertCircle /> Report a Problem
          </CardTitle>
          <CardDescription>
            Experiencing an issue or have a suggestion? Let us know. Our AI will analyze your report and forward it to our team.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {reportResult ? (
            <div className="p-6 bg-green-500/10 text-green-700 rounded-lg text-center space-y-4">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600"/>
                <h3 className="text-xl font-semibold">Thank You!</h3>
                <p>{reportResult.confirmationMessage}</p>
                <p className="text-sm text-green-600/80">
                    We've categorized this as a "{reportResult.category}" issue with "{reportResult.priority}" priority.
                </p>
                <Button onClick={() => setReportResult(null)}>Submit Another Report</Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Problem Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please describe the issue in detail. What were you doing? What did you expect to happen? What actually happened?"
                          className="min-h-[150px]"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormDescription>
                        The more detail you provide, the better we can understand and fix the problem.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Analyzing Report...' : 'Submit Report'}
                </Button>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
