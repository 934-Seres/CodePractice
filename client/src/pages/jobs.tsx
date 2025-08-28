import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import JobCard from "@/components/jobs/job-card";
import JobFilters from "@/components/jobs/job-filters";
import PostJobModal from "@/components/jobs/post-job-modal";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { Job } from "@shared/schema";

export default function Jobs() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    jobType: "",
    location: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: jobs = [], isLoading: jobsLoading, refetch } = useQuery({
    queryKey: ["/api/jobs", filters, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: jobsPerPage.toString(),
        offset: ((currentPage - 1) * jobsPerPage).toString(),
        ...(filters.jobType && { jobType: filters.jobType }),
        ...(filters.location && { location: filters.location }),
        ...(filters.search && { search: filters.search }),
      });

      const response = await fetch(`/api/jobs?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }
      return response.json() as Promise<Job[]>;
    },
    enabled: isAuthenticated,
  });

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleJobCreated = () => {
    refetch();
    setIsPostModalOpen(false);
    toast({
      title: "Success",
      description: "Job posted successfully!",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Job Opportunities</h2>
              <p className="text-muted-foreground">Discover your next career opportunity</p>
            </div>
            <Button
              onClick={() => setIsPostModalOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-post-job"
            >
              <Plus className="h-4 w-4 mr-2" />
              Post Job
            </Button>
          </div>
          
          {/* Job Search & Filters */}
          <JobFilters onFilterChange={handleFilterChange} />
        </div>
        
        {/* Job Listings */}
        <div className="mb-8">
          <p className="text-muted-foreground mb-6" data-testid="text-jobs-count">
            {jobs.length} jobs found
          </p>
          
          {jobsLoading ? (
            <div className="space-y-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bg-card rounded-lg border border-border p-6 animate-pulse">
                  <div className="h-6 bg-muted rounded mb-4 w-1/3"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4 w-2/3"></div>
                  <div className="flex space-x-2">
                    <div className="h-6 bg-muted rounded w-16"></div>
                    <div className="h-6 bg-muted rounded w-20"></div>
                    <div className="h-6 bg-muted rounded w-18"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg" data-testid="text-no-jobs">
                No jobs found. Try adjusting your filters or be the first to post a job!
              </p>
              <Button
                onClick={() => setIsPostModalOpen(true)}
                className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-post-first-job"
              >
                <Plus className="h-4 w-4 mr-2" />
                Post First Job
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} onRefetch={refetch} />
              ))}
            </div>
          )}
        </div>
        
        {/* Pagination */}
        {jobs.length > 0 && (
          <div className="flex justify-center space-x-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              data-testid="button-prev-page"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              className="bg-primary text-primary-foreground"
              data-testid="text-current-page"
            >
              {currentPage}
            </Button>
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={jobs.length < jobsPerPage}
              data-testid="button-next-page"
            >
              Next
            </Button>
          </div>
        )}
        
        {/* Load More Button Alternative */}
        {jobs.length > 0 && jobs.length >= jobsPerPage && (
          <div className="text-center mt-8">
            <Button
              variant="secondary"
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/80"
              data-testid="button-load-more"
            >
              Load More Jobs
            </Button>
          </div>
        )}
      </div>

      <Footer />

      {/* Post Job Modal */}
      <PostJobModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSuccess={handleJobCreated}
      />
    </div>
  );
}
