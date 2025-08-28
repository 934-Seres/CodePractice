import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertJobSchema } from "@shared/schema";
import { z } from "zod";
import { useState } from "react";
import { X, Plus } from "lucide-react";

const formSchema = insertJobSchema.extend({
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
  requirements: z.array(z.string()).optional(),
  benefits: z.array(z.string()).optional(),
  skills: z.array(z.string()).optional(),
});

type FormData = z.infer<typeof formSchema>;

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PostJobModal({ isOpen, onClose, onSuccess }: PostJobModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [skillInput, setSkillInput] = useState("");
  const [requirementInput, setRequirementInput] = useState("");
  const [benefitInput, setBenefitInput] = useState("");

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      company: "",
      location: "",
      jobType: "full_time" as const,
      salaryMin: "",
      salaryMax: "",
      requirements: [],
      benefits: [],
      skills: [],
      recruiterId: "",
      isActive: true,
    },
  });

  const createJobMutation = useMutation({
    mutationFn: async (data: FormData) => {
      return await apiRequest("POST", "/api/jobs", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/jobs"] });
      form.reset();
      setSkillInput("");
      setRequirementInput("");
      setBenefitInput("");
      onSuccess();
      toast({
        title: "Success",
        description: "Job posted successfully!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to post job",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createJobMutation.mutate(data);
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      const currentSkills = form.getValues("skills") || [];
      if (!currentSkills.includes(skillInput.trim())) {
        form.setValue("skills", [...currentSkills, skillInput.trim()]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    const currentSkills = form.getValues("skills") || [];
    form.setValue("skills", currentSkills.filter(skill => skill !== skillToRemove));
  };

  const addRequirement = () => {
    if (requirementInput.trim()) {
      const currentRequirements = form.getValues("requirements") || [];
      if (!currentRequirements.includes(requirementInput.trim())) {
        form.setValue("requirements", [...currentRequirements, requirementInput.trim()]);
      }
      setRequirementInput("");
    }
  };

  const removeRequirement = (requirementToRemove: string) => {
    const currentRequirements = form.getValues("requirements") || [];
    form.setValue("requirements", currentRequirements.filter(req => req !== requirementToRemove));
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      const currentBenefits = form.getValues("benefits") || [];
      if (!currentBenefits.includes(benefitInput.trim())) {
        form.setValue("benefits", [...currentBenefits, benefitInput.trim()]);
      }
      setBenefitInput("");
    }
  };

  const removeBenefit = (benefitToRemove: string) => {
    const currentBenefits = form.getValues("benefits") || [];
    form.setValue("benefits", currentBenefits.filter(benefit => benefit !== benefitToRemove));
  };

  const jobTypes = [
    { value: "full_time", label: "Full-time" },
    { value: "part_time", label: "Part-time" },
    { value: "contract", label: "Contract" },
    { value: "remote", label: "Remote" },
    { value: "internship", label: "Internship" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Post New Job</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Title *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g. Senior Frontend Developer" 
                        {...field} 
                        data-testid="input-job-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g. TechCorp Inc." 
                        {...field} 
                        data-testid="input-job-company"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="e.g. San Francisco, CA or Remote" 
                        {...field} 
                        data-testid="input-job-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="jobType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Job Type *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-job-type">
                          <SelectValue placeholder="Select job type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {jobTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="salaryMin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Minimum Salary</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input 
                          type="number" 
                          placeholder="50000"
                          className="pl-8"
                          {...field}
                          data-testid="input-job-salary-min"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="salaryMax"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Maximum Salary</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input 
                          type="number" 
                          placeholder="80000"
                          className="pl-8"
                          {...field}
                          data-testid="input-job-salary-max"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Description *</FormLabel>
                  <FormControl>
                    <Textarea 
                      rows={6}
                      placeholder="Describe the job role, responsibilities, and what you're looking for in a candidate..."
                      className="resize-none"
                      {...field}
                      data-testid="textarea-job-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Skills Section */}
            <div>
              <FormLabel>Required Skills</FormLabel>
              <div className="flex space-x-2 mt-2">
                <Input
                  placeholder="Add a skill"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  data-testid="input-job-skill"
                />
                <Button
                  type="button"
                  onClick={addSkill}
                  variant="outline"
                  data-testid="button-add-skill"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {(form.watch("skills") || []).map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="flex items-center space-x-1"
                    data-testid={`badge-job-skill-${index}`}
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-1 hover:bg-destructive/20 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Requirements Section */}
            <div>
              <FormLabel>Requirements</FormLabel>
              <div className="flex space-x-2 mt-2">
                <Input
                  placeholder="Add a requirement"
                  value={requirementInput}
                  onChange={(e) => setRequirementInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                  data-testid="input-job-requirement"
                />
                <Button
                  type="button"
                  onClick={addRequirement}
                  variant="outline"
                  data-testid="button-add-requirement"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {(form.watch("requirements") || []).map((requirement, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="flex items-center space-x-1"
                    data-testid={`badge-job-requirement-${index}`}
                  >
                    <span>{requirement}</span>
                    <button
                      type="button"
                      onClick={() => removeRequirement(requirement)}
                      className="ml-1 hover:bg-destructive/20 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            {/* Benefits Section */}
            <div>
              <FormLabel>Benefits</FormLabel>
              <div className="flex space-x-2 mt-2">
                <Input
                  placeholder="Add a benefit"
                  value={benefitInput}
                  onChange={(e) => setBenefitInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                  data-testid="input-job-benefit"
                />
                <Button
                  type="button"
                  onClick={addBenefit}
                  variant="outline"
                  data-testid="button-add-benefit"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {(form.watch("benefits") || []).map((benefit, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="flex items-center space-x-1 bg-green-50 text-green-700 border-green-200"
                    data-testid={`badge-job-benefit-${index}`}
                  >
                    <span>{benefit}</span>
                    <button
                      type="button"
                      onClick={() => removeBenefit(benefit)}
                      className="ml-1 hover:bg-destructive/20 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex space-x-4 pt-6">
              <Button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={createJobMutation.isPending}
                data-testid="button-submit-job"
              >
                {createJobMutation.isPending ? (
                  <div className="flex items-center justify-center">
                    <span>Posting...</span>
                    <div className="loading-spinner ml-2"></div>
                  </div>
                ) : (
                  "Post Job"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                disabled={createJobMutation.isPending}
                data-testid="button-cancel-job"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
