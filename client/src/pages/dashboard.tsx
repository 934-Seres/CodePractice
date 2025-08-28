import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Briefcase, FileText, Calendar, DollarSign, Eye } from "lucide-react";
import type { Product, Job, JobApplication } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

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

  // Fetch user's products
  const { data: userProducts = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/users", user?.id, "products"],
    enabled: !!user?.id,
  });

  // Fetch user's jobs (if recruiter)
  const { data: userJobs = [], isLoading: jobsLoading } = useQuery<Job[]>({
    queryKey: ["/api/users", user?.id, "jobs"],
    enabled: !!user?.id,
  });

  // Fetch user's applications
  const { data: userApplications = [], isLoading: applicationsLoading } = useQuery<JobApplication[]>({
    queryKey: ["/api/applications"],
    enabled: !!user?.id,
  });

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

  const firstName = user?.firstName || "User";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            My Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your products, jobs, and applications
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-primary mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-my-products-count">
                    {userProducts.length}
                  </div>
                  <div className="text-sm text-muted-foreground">My Products</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Briefcase className="h-8 w-8 text-accent mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-my-jobs-count">
                    {userJobs.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Jobs Posted</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-my-applications-count">
                    {userApplications.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Applications</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-total-earnings">
                    $0
                  </div>
                  <div className="text-sm text-muted-foreground">Total Earnings</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="products" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products" data-testid="tab-products">My Products</TabsTrigger>
            <TabsTrigger value="jobs" data-testid="tab-jobs">My Jobs</TabsTrigger>
            <TabsTrigger value="applications" data-testid="tab-applications">Applications</TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Products</CardTitle>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 border border-border rounded-lg animate-pulse">
                        <div className="w-16 h-16 bg-muted rounded"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-muted rounded mb-2"></div>
                          <div className="h-4 bg-muted rounded w-2/3"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : userProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground" data-testid="text-no-products-message">
                      You haven't posted any products yet.
                    </p>
                    <Button 
                      className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => window.location.href = "/marketplace"}
                      data-testid="button-start-selling"
                    >
                      Start Selling
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userProducts.map((product: Product) => (
                      <div key={product.id} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                        <div className="w-16 h-16 bg-muted rounded flex items-center justify-center">
                          <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold" data-testid={`text-product-title-${product.id}`}>
                            {product.title}
                          </h4>
                          <p className="text-sm text-muted-foreground" data-testid={`text-product-price-${product.id}`}>
                            ${product.price}
                          </p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant={product.isActive ? "default" : "secondary"}>
                              {product.isActive ? "Active" : "Inactive"}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {product.condition.replace("_", " ")}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" data-testid={`button-view-product-${product.id}`}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Jobs I've Posted</CardTitle>
              </CardHeader>
              <CardContent>
                {jobsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="p-4 border border-border rounded-lg animate-pulse">
                        <div className="h-6 bg-muted rounded mb-2"></div>
                        <div className="h-4 bg-muted rounded mb-4 w-2/3"></div>
                        <div className="flex space-x-2">
                          <div className="h-6 bg-muted rounded w-16"></div>
                          <div className="h-6 bg-muted rounded w-20"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : userJobs.length === 0 ? (
                  <div className="text-center py-12">
                    <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground" data-testid="text-no-jobs-message">
                      You haven't posted any jobs yet.
                    </p>
                    <Button 
                      className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => window.location.href = "/jobs"}
                      data-testid="button-start-hiring"
                    >
                      Start Hiring
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userJobs.map((job: Job) => (
                      <div key={job.id} className="p-4 border border-border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold" data-testid={`text-job-title-${job.id}`}>
                            {job.title}
                          </h4>
                          <Badge variant={job.isActive ? "default" : "secondary"}>
                            {job.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-job-company-${job.id}`}>
                          {job.company} • {job.location}
                        </p>
                        <div className="flex items-center space-x-2 mb-3">
                          <Badge variant="outline" className="capitalize">
                            {job.jobType.replace("_", " ")}
                          </Badge>
                          {job.salaryMin && job.salaryMax && (
                            <Badge variant="outline" data-testid={`text-job-salary-${job.id}`}>
                              ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}
                            </Badge>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" data-testid={`button-view-applications-${job.id}`}>
                            View Applications
                          </Button>
                          <Button variant="outline" size="sm" data-testid={`button-edit-job-${job.id}`}>
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Job Applications</CardTitle>
              </CardHeader>
              <CardContent>
                {applicationsLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="p-4 border border-border rounded-lg animate-pulse">
                        <div className="h-6 bg-muted rounded mb-2"></div>
                        <div className="h-4 bg-muted rounded mb-4 w-2/3"></div>
                        <div className="h-6 bg-muted rounded w-20"></div>
                      </div>
                    ))}
                  </div>
                ) : userApplications.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground" data-testid="text-no-applications-message">
                      You haven't applied to any jobs yet.
                    </p>
                    <Button 
                      className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => window.location.href = "/jobs"}
                      data-testid="button-find-jobs"
                    >
                      Find Jobs
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userApplications.map((application: JobApplication) => (
                      <div key={application.id} className="p-4 border border-border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold" data-testid={`text-application-job-${application.id}`}>
                            Job Application
                          </h4>
                          <Badge 
                            variant={application.status === "pending" ? "outline" : 
                                   application.status === "accepted" ? "default" : "destructive"}
                            data-testid={`status-application-${application.id}`}
                          >
                            {application.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Applied on {new Date(application.createdAt!).toLocaleDateString()}
                        </p>
                        {application.coverLetter && (
                          <p className="text-sm text-muted-foreground mb-2" data-testid={`text-cover-letter-${application.id}`}>
                            Cover Letter: {application.coverLetter.substring(0, 100)}...
                          </p>
                        )}
                        <Button variant="outline" size="sm" data-testid={`button-view-application-${application.id}`}>
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
