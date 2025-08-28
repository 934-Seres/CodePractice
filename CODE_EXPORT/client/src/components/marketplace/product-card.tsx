import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, User } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(parseFloat(price));
  };

  const getConditionBadgeColor = (condition: string) => {
    switch (condition) {
      case 'new':
        return 'bg-green-100 text-green-800';
      case 'used_like_new':
        return 'bg-blue-100 text-blue-800';
      case 'used_good':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCondition = (condition: string) => {
    return condition.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const defaultImage = `https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300`;

  return (
    <Card className="bg-card rounded-lg border border-border overflow-hidden card-hover">
      <img 
        src={product.images?.[0] || defaultImage}
        alt={product.title}
        className="w-full h-48 object-cover"
        data-testid={`img-product-${product.id}`}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = defaultImage;
        }}
      />
      <CardContent className="p-4">
        <h3 
          className="font-semibold mb-2 line-clamp-2" 
          data-testid={`text-product-title-${product.id}`}
        >
          {product.title}
        </h3>
        <p 
          className="text-muted-foreground text-sm mb-3 line-clamp-2" 
          data-testid={`text-product-description-${product.id}`}
        >
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span 
            className="text-2xl font-bold text-primary" 
            data-testid={`text-product-price-${product.id}`}
          >
            {formatPrice(product.price)}
          </span>
          <Badge 
            className={getConditionBadgeColor(product.condition)}
            data-testid={`badge-product-condition-${product.id}`}
          >
            {formatCondition(product.condition)}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center text-sm text-muted-foreground">
            <User className="h-4 w-4 mr-1" />
            <span data-testid={`text-product-seller-${product.id}`}>
              Seller
            </span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Star className="h-4 w-4 text-yellow-400 mr-1" />
            <span data-testid={`text-product-rating-${product.id}`}>
              4.5 (12)
            </span>
          </div>
        </div>
        
        <Button 
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" 
          data-testid={`button-view-product-${product.id}`}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
