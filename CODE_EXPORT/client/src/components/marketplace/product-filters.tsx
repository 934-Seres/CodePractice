import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface ProductFiltersProps {
  onFilterChange: (filters: {
    category: string;
    condition: string;
    minPrice: string;
    maxPrice: string;
    search: string;
  }) => void;
}

export default function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [filters, setFilters] = useState({
    category: "",
    condition: "",
    minPrice: "",
    maxPrice: "",
    search: "",
  });

  const categories = [
    { value: "electronics", label: "Electronics" },
    { value: "fashion", label: "Fashion" },
    { value: "home_garden", label: "Home & Garden" },
    { value: "sports", label: "Sports" },
    { value: "books", label: "Books" },
    { value: "toys", label: "Toys" },
    { value: "automotive", label: "Automotive" },
    { value: "other", label: "Other" },
  ];

  const conditions = [
    { value: "new", label: "New" },
    { value: "used_like_new", label: "Used - Like New" },
    { value: "used_good", label: "Used - Good" },
    { value: "used_fair", label: "Used - Fair" },
  ];

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const applyFilters = () => {
    onFilterChange(filters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      category: "",
      condition: "",
      minPrice: "",
      maxPrice: "",
      search: "",
    };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <Card className="bg-card rounded-lg border border-border sticky top-24">
      <CardContent className="p-6">
        <h3 className="font-semibold text-lg mb-4">Filters</h3>
        
        {/* Search */}
        <div className="mb-6">
          <Label htmlFor="search" className="block text-sm font-medium mb-2">
            Search
          </Label>
          <Input
            id="search"
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="w-full"
            data-testid="input-search-filter"
          />
        </div>
        
        {/* Category Filter */}
        <div className="mb-6">
          <Label className="block text-sm font-medium mb-2">Category</Label>
          <Select 
            value={filters.category} 
            onValueChange={(value) => handleFilterChange("category", value)}
          >
            <SelectTrigger className="w-full" data-testid="select-category-filter">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        {/* Price Range */}
        <div className="mb-6">
          <Label className="block text-sm font-medium mb-2">Price Range</Label>
          <div className="flex space-x-2">
            <Input 
              type="number" 
              placeholder="Min" 
              value={filters.minPrice}
              onChange={(e) => handleFilterChange("minPrice", e.target.value)}
              className="flex-1"
              data-testid="input-min-price-filter"
            />
            <Input 
              type="number" 
              placeholder="Max" 
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
              className="flex-1"
              data-testid="input-max-price-filter"
            />
          </div>
        </div>
        
        {/* Condition */}
        <div className="mb-6">
          <Label className="block text-sm font-medium mb-2">Condition</Label>
          <Select 
            value={filters.condition} 
            onValueChange={(value) => handleFilterChange("condition", value)}
          >
            <SelectTrigger className="w-full" data-testid="select-condition-filter">
              <SelectValue placeholder="All Conditions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Conditions</SelectItem>
              {conditions.map((condition) => (
                <SelectItem key={condition.value} value={condition.value}>
                  {condition.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Button 
            onClick={applyFilters}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            data-testid="button-apply-filters"
          >
            Apply Filters
          </Button>
          <Button 
            onClick={clearFilters}
            variant="outline"
            className="w-full"
            data-testid="button-clear-filters"
          >
            Clear Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
