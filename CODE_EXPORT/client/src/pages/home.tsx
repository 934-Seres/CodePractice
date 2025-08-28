import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import RoleSelector from "@/components/ui/role-selector";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Briefcase, TrendingUp, Users } from "lucide-react";

export default function Home() {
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

  const firstName = user?.firstName || "there";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {firstName}!
          </h1>
          <p className="text-muted-foreground">
            What would you like to do today?
          </p>
        </div>

        {/* Role Selector */}
        <RoleSelector />

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-primary mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-total-products">
                    1,247
                  </div>
                  <div className="text-sm text-muted-foreground">Products Available</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Briefcase className="h-8 w-8 text-accent mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-total-jobs">
                    523
                  </div>
                  <div className="text-sm text-muted-foreground">Job Openings</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-active-users">
                    12,450
                  </div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600 mr-3" />
                <div>
                  <div className="text-2xl font-bold text-foreground" data-testid="text-new-listings">
                    89
                  </div>
                  <div className="text-sm text-muted-foreground">New Today</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Products</h3>
              <div className="space-y-3">
                {[
                  { name: "Wireless Headphones", price: "$299", time: "2 hours ago" },
                  { name: "Vintage Leather Bag", price: "$129", time: "4 hours ago" },
                  { name: "Smart Fitness Watch", price: "$199", time: "6 hours ago" },
                ].map((product, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                    <div>
                      <div className="font-medium" data-testid={`text-product-name-${index}`}>
                        {product.name}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-product-time-${index}`}>
                        {product.time}
                      </div>
                    </div>
                    <div className="text-primary font-semibold" data-testid={`text-product-price-${index}`}>
                      {product.price}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Jobs</h3>
              <div className="space-y-3">
                {[
                  { title: "Senior Frontend Developer", company: "TechCorp", salary: "$120k - $150k" },
                  { title: "UX/UI Designer", company: "DesignStudio", salary: "$85k - $110k" },
                  { title: "Marketing Manager", company: "GrowthCo", salary: "$95k - $125k" },
                ].map((job, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                    <div>
                      <div className="font-medium" data-testid={`text-job-title-${index}`}>
                        {job.title}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-job-company-${index}`}>
                        {job.company}
                      </div>
                    </div>
                    <div className="text-primary font-semibold" data-testid={`text-job-salary-${index}`}>
                      {job.salary}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
