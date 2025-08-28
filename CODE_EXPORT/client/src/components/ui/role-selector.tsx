import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag, Briefcase, Plus } from "lucide-react";

export default function RoleSelector() {
  const roles = [
    {
      icon: ShoppingBag,
      title: "Browse Products",
      description: "Find items to buy",
      href: "/marketplace",
      color: "text-primary",
      bgColor: "bg-primary/5",
      borderColor: "border-primary",
      testId: "button-browse-products"
    },
    {
      icon: Briefcase,
      title: "Find Jobs",
      description: "Search opportunities",
      href: "/jobs",
      color: "text-accent",
      bgColor: "bg-accent/5",
      borderColor: "border-accent",
      testId: "button-find-jobs"
    },
    {
      icon: Plus,
      title: "Post Item/Job",
      description: "Sell or hire",
      href: "/dashboard",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      testId: "button-post-item-job"
    }
  ];

  return (
    <div className="mb-8">
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">What would you like to do today?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {roles.map((role, index) => {
              const IconComponent = role.icon;
              
              return (
                <Link key={index} href={role.href}>
                  <a
                    className={`flex items-center p-4 border-2 ${role.borderColor} ${role.bgColor} rounded-lg hover:bg-opacity-80 transition-colors block`}
                    data-testid={role.testId}
                  >
                    <IconComponent className={`${role.color} h-6 w-6 mr-3`} />
                    <div className="text-left">
                      <div className="font-medium text-foreground">{role.title}</div>
                      <div className="text-sm text-muted-foreground">{role.description}</div>
                    </div>
                  </a>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
