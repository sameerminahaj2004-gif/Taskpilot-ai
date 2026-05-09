import { useState } from "react";
import { useLocation } from "wouter";
import { 
  useGetProject, 
  useUpdateProject, 
  useDeleteProject, 
  useCreateTask,
  useUpdateTask,
  useDeleteTask
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ArrowLeft, Plus, MoreVertical, Trash2, Edit2, AlertCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  category: z.string().optional(),
  priority: z.enum(["Low", "Medium", "High", "Critical"]),
  status: z.enum(["Pending", "In Progress", "Completed", "Blocked"]),
});

const priorityColors: Record<string, string> = {
  Low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Medium: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  High: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  Critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

const statusColors: Record<string, string> = {
  Pending: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  "In Progress": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Completed: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  Blocked: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const projectId = parseInt(params.id, 10);
  const [_, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  
  const { data: project, isLoading, error } = useGetProject(projectId);
  const deleteProject = useDeleteProject();
  const updateProject = useUpdateProject();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const form = useForm<z.infer<typeof createTaskSchema>>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      priority: "Medium",
      status: "Pending",
    },
  });

  const onTaskSubmit = (data: z.infer<typeof createTaskSchema>) => {
    createTask.mutate(
      { data: { ...data, projectId } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [`/api/projects/${projectId}`] });
          setIsTaskModalOpen(false);
          form.reset();
          toast({ title: "Task created successfully" });
        },
        onError: () => {
          toast({ title: "Failed to create task", variant: "destructive" });
        }
      }
    );
  };

  const handleTaskStatusChange = (taskId: number, status: string) => {
    updateTask.mutate(
      { id: taskId, data: { status } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [`/api/projects/${projectId}`] });
        }
      }
    );
  };

  const handleProjectDelete = () => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject.mutate(
        { id: projectId },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
            setLocation("/projects");
            toast({ title: "Project deleted" });
          }
        }
      );
    }
  };

  const handleTaskDelete = (taskId: number) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask.mutate(
        { id: taskId },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`/api/projects/${projectId}`] });
            toast({ title: "Task deleted" });
          }
        }
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="mx-auto h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl font-bold">Project not found</h2>
        <Button variant="outline" className="mt-4" onClick={() => setLocation("/projects")}>
          Back to Projects
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center text-sm text-muted-foreground mb-4">
        <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent mr-2" onClick={() => setLocation("/projects")}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        / <span className="ml-2 text-foreground font-medium">{project.title}</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
          {project.description && (
            <p className="text-muted-foreground mt-2 max-w-2xl">{project.description}</p>
          )}
          <div className="flex items-center gap-3 mt-4">
            <Badge variant="outline" className={statusColors[project.status] || ""}>
              {project.status}
            </Badge>
            <span className="text-sm text-muted-foreground">
              Created {new Date(project.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Dialog open={isTaskModalOpen} onOpenChange={setIsTaskModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create New Task</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onTaskSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Task summary..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Task details..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Priority</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select priority" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Low">Low</SelectItem>
                              <SelectItem value="Medium">Medium</SelectItem>
                              <SelectItem value="High">High</SelectItem>
                              <SelectItem value="Critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Frontend" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button type="submit" className="w-full mt-4" disabled={createTask.isPending}>
                    {createTask.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Create Task
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                className="text-destructive focus:text-destructive" 
                onClick={handleProjectDelete}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Project
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="pt-6">
        <h2 className="text-xl font-bold mb-4">Tasks ({project.tasks?.length || 0})</h2>
        
        {!project.tasks || project.tasks.length === 0 ? (
          <div className="text-center py-12 border rounded-xl bg-card border-dashed">
            <h3 className="text-lg font-medium">No tasks yet</h3>
            <p className="text-muted-foreground mt-1 mb-4">Add your first task to start building.</p>
            <Button onClick={() => setIsTaskModalOpen(true)} variant="outline">
              Add Task
            </Button>
          </div>
        ) : (
          <div className="grid gap-3">
            {project.tasks.map((task) => (
              <Card key={task.id} className="hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <h4 className="font-semibold text-lg">{task.title}</h4>
                        {task.category && (
                          <Badge variant="outline" className="text-xs font-normal">
                            {task.category}
                          </Badge>
                        )}
                      </div>
                      {task.description && (
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <Badge variant="secondary" className={priorityColors[task.priority] || ""}>
                        {task.priority}
                      </Badge>
                      
                      <Select 
                        value={task.status} 
                        onValueChange={(val) => handleTaskStatusChange(task.id, val)}
                        disabled={updateTask.isPending}
                      >
                        <SelectTrigger className={`w-[130px] h-8 text-xs ${statusColors[task.status] || ""}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Blocked">Blocked</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem 
                            className="text-destructive focus:text-destructive" 
                            onClick={() => handleTaskDelete(task.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Task
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}