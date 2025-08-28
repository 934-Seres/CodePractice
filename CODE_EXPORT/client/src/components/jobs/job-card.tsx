import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Building, MapPin, Clock, Bookmark, DollarSign } from "lucide-react";
import type { Job } from "@shared/schema";

interface JobCardProps {
  job: Job;
  onRefetch: () => void;
}

export default function JobCard({ job, onRefetch }: JobCardProps) {
  const { toast } = useToast();
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [selectedResume, setSelectedResume] = useState<File | null>(null);

  const formatSalary = (min: number | null, max: number | null) => {
    if (!min && !max) return "Salary not specified";
    if (min && max) {
      return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
    }
    if (min) return `From $${min.toLocaleString()}`;
    if (max) return `Up to $${max.toLocaleString()}`;
    return "Salary not specified";
  };

  const formatJobType = (jobType: string) => {
    return jobType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getJobTypeBadgeColor = (jobType: string) => {
    switch (jobType) {
      case 'full_time':
        return 'bg-green-100 text-green-800';
      case 'part_time':
        return 'bg-blue-100 text-blue-800';
      case 'contract':
        return 'bg-purple-100 text-purple-800';
      case 'remote':
        return 'bg-indigo-100 text-indigo-800';
      case 'internship':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "1 day ago";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  };

  const applyMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("jobId", job.id);
      formData.append("coverLetter", coverLetter);
      
      if (selectedResume) {
        formData.append("resume", selectedResume);
      }

      return await apiRequest("POST", "/api/applications", formData);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Application submitted successfully!",
      });
      setIsApplyModalOpen(false);
      setCoverLetter("");
      setSelectedResume(null);
      onRefetch();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit application",
        variant: "destructive",
      });
    },
  });

  const handleApply = () => {
    applyMutation.mutate();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Resume must be less than 10MB",
          variant: "destructive",
        });
        return;
      }
      setSelectedResume(file);
    }
  };

  return (
    <>
      <Card className="bg-card rounded-lg border border-border card-hover">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row justify-between">
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 
                    className="text-xl font-semibold mb-2" 
                    data-testid={`text-job-title-${job.id}`}
                  >
                    {job.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center">
                      <Building className="h-4 w-4 mr-2" />
                      <span data-testid={`text-job-company-${job.id}`}>
                        {job.company}
                      </span>
                    </span>
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span data-testid={`text-job-location-${job.id}`}>
                        {job.location}
                      </span>
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      <span data-testid={`text-job-time-${job.id}`}>
                        {formatTimeAgo(job.createdAt!.toString())}
                      </span>
                    </span>
                  </div>
                  <p 
                    className="text-muted-foreground mb-4 line-clamp-3" 
                    data-testid={`text-job-description-${job.id}`}
                  >
                    {job.description}
                  </p>
                  {job.skills && job.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.slice(0, 4).map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-primary/10 text-primary border-primary/20"
                          data-testid={`badge-job-skill-${job.id}-${index}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                      {job.skills.length > 4 && (
                        <Badge variant="outline" className="text-muted-foreground">
                          +{job.skills.length - 4} more
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
                <div className="text-right ml-4">
                  <div className="flex items-center text-2xl font-bold text-primary mb-1">
                    <DollarSign className="h-6 w-6 mr-1" />
                    <span data-testid={`text-job-salary-${job.id}`}>
                      {job.salaryMin && job.salaryMax ? 
                        `${Math.floor(job.salaryMin / 1000)}k - ${Math.floor(job.salaryMax / 1000)}k` :
                        "TBD"
                      }
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">per year</div>
                  <div className="mt-2">
                    <Badge 
                      className={getJobTypeBadgeColor(job.jobType)}
                      data-testid={`badge-job-type-${job.id}`}
                    >
                      {formatJobType(job.jobType)}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <Button
                  onClick={() => setIsApplyModalOpen(true)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  data-testid={`button-apply-job-${job.id}`}
                >
                  Apply Now
                </Button>
                <Button
                  variant="outline"
                  className="border-border hover:bg-muted transition-colors"
                  data-testid={`button-save-job-${job.id}`}
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button
                  variant="outline"
                  className="border-border hover:bg-muted transition-colors"
                  data-testid={`button-view-job-details-${job.id}`}
                >
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Apply Modal */}
      <Dialog open={isApplyModalOpen} onOpenChange={setIsApplyModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Apply for {job.title}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="cover-letter" className="text-sm font-medium">
                Cover Letter
              </Label>
              <Textarea
                id="cover-letter"
                placeholder="Write a brief cover letter explaining why you're interested in this position..."
                rows={5}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                className="mt-2 resize-none"
                data-testid="textarea-cover-letter"
              />
            </div>

            <div>
              <Label htmlFor="resume" className="text-sm font-medium">
                Resume (Optional)
              </Label>
              <div className="mt-2">
                <input
                  id="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileSelect}
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                  data-testid="input-resume-upload"
                />
                {selectedResume && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Selected: {selectedResume.name}
                  </p>
                )}
              </div>
            </div>

            <div className="flex space-x-4 pt-4">
              <Button
                onClick={handleApply}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={applyMutation.isPending}
                data-testid="button-submit-application"
              >
                {applyMutation.isPending ? (
                  <div className="flex items-center justify-center">
                    <span>Submitting...</span>
                    <div className="loading-spinner ml-2"></div>
                  </div>
                ) : (
                  "Submit Application"
                )}
              </Button>
              <Button
                onClick={() => setIsApplyModalOpen(false)}
                variant="outline"
                className="flex-1"
                disabled={applyMutation.isPending}
                data-testid="button-cancel-application"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
