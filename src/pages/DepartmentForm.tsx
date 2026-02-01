import { useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { departmentApi } from "@/services/api";
import { Layout } from "@/components/Layout";

// Zod schema for the department form
const departmentSchema = z.object({
  departmentName: z
    .string()
    .min(1, "Department name is required")
    .max(100, "Department name must be less than 100 characters"),
});

// Infer TypeScript type from Zod schema
type DepartmentFormValues = z.infer<typeof departmentSchema>;

// Type for API payload
export interface DepartmentFormData {
  departmentName: string;
}

export default function DepartmentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEditing = Boolean(id);

  // react-hook-form setup
  const form = useForm<DepartmentFormValues>({
    resolver: zodResolver(departmentSchema),
    defaultValues: {
      departmentName: "",
    },
  });

  // Fetch department if editing
  const { data: department, isLoading: loadingDepartment } = useQuery({
    queryKey: ["department", id],
    queryFn: () => departmentApi.getById(Number(id)),
    enabled: isEditing,
  });

  // Reset form when department data is loaded
  useEffect(() => {
    if (department) {
      form.reset({
        departmentName: department.departmentName || "",
      });
    }
  }, [department, form]);

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: DepartmentFormData) => departmentApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      toast({
        title: "Department created",
        description: "The department has been successfully added.",
      });
      navigate("/departments");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create department. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: (data: DepartmentFormData) => departmentApi.update(Number(id), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      toast({
        title: "Department updated",
        description: "The department has been successfully updated.",
      });
      navigate("/departments");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update department. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Handle form submission
  const onSubmit = (data: DepartmentFormValues) => {
    const payload: DepartmentFormData = {
      departmentName: data.departmentName,
    };

    if (isEditing) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  // Loading state
  if (isEditing && loadingDepartment) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-lg space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/departments">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {isEditing ? "Edit Department" : "Add Department"}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {isEditing ? "Update department information" : "Create a new department"}
            </p>
          </div>
        </div>

        {/* Form */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Department Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="departmentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., HR, Sales, Finance" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" asChild>
                    <Link to="/departments">Cancel</Link>
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isEditing ? "Update Department" : "Add Department"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
