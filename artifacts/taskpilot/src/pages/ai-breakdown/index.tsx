import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useListProjects, useAiBreakdown } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot, Loader2, Wand2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const breakdownSchema = z.object({
  requirement: z.string().min(10, "Requirement description must be at least 10 characters"),
  projectId: z.string().min(1, "Please select a project"),
});

export default function AiBreakdown() {
  const { data: projects } = useListProjects();
  const breakdownMutation = useAiBreakdown();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof breakdownSchema>>({
    resolver: zodResolver(breakdownSchema),
    defaultValues: {
      requirement: "",
      projectId: "",
    },
  });

  const onSubmit = (data: z.infer<typeof breakdownSchema>) => {
    breakdownMutation.mutate(
      { data: { requirement: data.requirement, projectId: parseInt(data.projectId, 10) } },
      {
        onSuccess: () => {
          toast({ title: "Analysis complete", description: "Tasks have been added to your project." });
        },
        onError: (err) => {
          toast({ title: "Analysis failed", description: err.message, variant: "destructive" });
        }
      }
    );
  };

  const hasResult = !!breakdownMutation.data;
  const resultData = breakdownMutation.data?.data;

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Bot className="h-5 w-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">AI Breakdown</h1>
        </div>
        <p className="text-muted-foreground">
          Describe a feature or requirement, and TaskPilot will automatically break it down into categorized, actionable tasks.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Requirement</CardTitle>
              <CardDescription>What do you need to build?</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="projectId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target Project</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a project" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {projects?.map((p) => (
                              <SelectItem key={p.id} value={p.id.toString()}>
                                {p.title}
                              </SelectItem>
                            ))}
                            {projects?.length === 0 && (
                              <SelectItem value="none" disabled>No projects available</SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="requirement"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Feature Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="e.g., We need a user profile page where users can update their avatar, change their password, and configure notification preferences."
                            className="min-h-[200px] resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={breakdownMutation.isPending || !projects?.length}
                  >
                    {breakdownMutation.isPending ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                    ) : (
                      <><Wand2 className="mr-2 h-4 w-4" /> Generate Tasks</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-3">
          {breakdownMutation.isPending ? (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center border rounded-xl bg-card border-dashed p-8">
              <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                <Bot className="h-6 w-6 text-primary animate-pulse" />
              </div>
              <h3 className="text-lg font-medium text-foreground">Analyzing Requirement</h3>
              <p className="text-muted-foreground text-center mt-2 max-w-sm">
                Our AI is breaking down your feature into frontend, backend, database, API, and testing tasks.
              </p>
            </div>
          ) : hasResult && resultData ? (
            <div className="space-y-6">
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-full">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">{breakdownMutation.data.message}</h3>
                  <p className="text-sm text-muted-foreground mt-1">These tasks have been added to your project and are ready for assignment.</p>
                </div>
              </div>

              <div className="grid gap-4">
                {Object.entries(resultData).map(([category, tasks]) => {
                  if (!tasks || tasks.length === 0) return null;
                  
                  const categoryName = category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
                  
                  return (
                    <Card key={category}>
                      <CardHeader className="pb-3 py-4">
                        <CardTitle className="text-sm flex items-center justify-between">
                          {categoryName}
                          <Badge variant="secondary">{tasks.length}</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pb-4">
                        <ul className="space-y-2">
                          {tasks.map((task, i) => (
                            <li key={i} className="text-sm flex items-start gap-2">
                              <span className="text-primary mt-0.5">•</span>
                              <span className="text-foreground/90">{task}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center border rounded-xl bg-muted/30 border-dashed p-8 text-center">
              <Wand2 className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-medium text-foreground">Awaiting Input</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Describe a requirement on the left to see the AI-generated task breakdown here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}