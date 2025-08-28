import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProductCard from "@/components/marketplace/product-card";
import ProductFilters from "@/components/marketplace/product-filters";
import PostProductModal from "@/components/marketplace/post-product-modal";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { Product } from "@shared/schema";

export default function Marketplace() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    condition: "",
    minPrice: "",
    maxPrice: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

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

  const { data: products = [], isLoading: productsLoading, refetch } = useQuery({
    queryKey: ["/api/products", filters, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: productsPerPage.toString(),
        offset: ((currentPage - 1) * productsPerPage).toString(),
        ...(filters.category && { category: filters.category }),
        ...(filters.condition && { condition: filters.condition }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.search && { search: filters.search }),
      });

      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json() as Promise<Product[]>;
    },
    enabled: isAuthenticated,
  });

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleProductCreated = () => {
    refetch();
    setIsPostModalOpen(false);
    toast({
      title: "Success",
      description: "Product posted successfully!",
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters onFilterChange={handleFilterChange} />
          </div>
          
          {/* Product Listings */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold">Marketplace</h2>
                <p className="text-muted-foreground" data-testid="text-products-count">
                  {products.length} products found
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  onClick={() => setIsPostModalOpen(true)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-post-product"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Post Product
                </Button>
              </div>
            </div>
            
            {/* Product Grid */}
            {productsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-card rounded-lg border border-border p-4 animate-pulse">
                    <div className="h-48 bg-muted rounded mb-4"></div>
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg" data-testid="text-no-products">
                  No products found. Try adjusting your filters or be the first to post a product!
                </p>
                <Button
                  onClick={() => setIsPostModalOpen(true)}
                  className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-post-first-product"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Post First Product
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
            
            {/* Pagination */}
            {products.length > 0 && (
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
                  disabled={products.length < productsPerPage}
                  data-testid="button-next-page"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />

      {/* Post Product Modal */}
      <PostProductModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onSuccess={handleProductCreated}
      />
    </div>
  );
}
