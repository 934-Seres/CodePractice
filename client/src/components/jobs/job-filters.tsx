import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

interface JobFiltersProps {
  onFilterChange: (filters: {
    jobType: string;
    location: string;
    search: string;
  }) => void;
}

export default function JobFilters({ onFilterChange }: JobFiltersProps) {
  const [filters, setFilters] = useState({
    jobType: "",
    location: "",
    search: "",
  });

  const jobTypes = [
    { value: "full_time", label: "Full-time" },
    { value: "part_time", label: "Part-time" },
    { value: "contract", label: "Contract" },
    { value: "remote", label: "Remote" },
    { value: "internship", label: "Internship" },
  ];

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const searchJobs = () => {
    onFilterChange(filters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      jobType: "",
      location: "",
      search: "",
    };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      searchJobs();
    }
  };

  return (
    <Card className="bg-card rounded-lg border border-border">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="job-search" className="block text-sm font-medium mb-2">
              Job Title/Keywords
            </Label>
            <Input
              id="job-search"
              type="text"
              placeholder="e.g. Frontend Developer"
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full"
              data-testid="input-job-search"
            />
          </div>
          
          <div>
            <Label htmlFor="job-location" className="block text-sm font-medium mb-2">
              Location
            </Label>
            <Input
              id="job-location"
              type="text"
              placeholder="e.g. New York, Remote"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full"
              data-testid="input-job-location"
            />
          </div>
          
          <div>
            <Label className="block text-sm font-medium mb-2">Job Type</Label>
            <Select 
              value={filters.jobType} 
              onValueChange={(value) => handleFilterChange("jobType", value)}
            >
              <SelectTrigger className="w-full" data-testid="select-job-type">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                {jobTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end space-x-2">
            <Button
              onClick={searchJobs}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              data-testid="button-search-jobs"
            >
              <Search className="h-4 w-4 mr-2" />
              Search Jobs
            </Button>
            <Button
              onClick={clearFilters}
              variant="outline"
              data-testid="button-clear-job-filters"
            >
              Clear
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
