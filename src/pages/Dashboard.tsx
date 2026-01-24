import { useQuery } from "@tanstack/react-query";
import { Users, Building2, DollarSign, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { employeeApi, departmentApi } from "@/services/api";
import { Layout } from "@/components/Layout";

export default function Dashboard() {
  const { data: employees = [], isLoading: loadingEmployees } = useQuery({
    queryKey: ["employees"],
    queryFn: employeeApi.getAll,
  });

  const { data: departments = [], isLoading: loadingDepartments } = useQuery({
    queryKey: ["departments"],
    queryFn: departmentApi.getAll,
  });

  const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
  const avgSalary = employees.length > 0 ? totalSalary / employees.length : 0;

  const stats = [
    {
      title: "Total Employees",
      value: loadingEmployees ? "..." : employees.length,
      icon: Users,
      href: "/employees",
    },
    {
      title: "Departments",
      value: loadingDepartments ? "..." : departments.length,
      icon: Building2,
      href: "/departments",
    },
    {
      title: "Total Payroll",
      value: loadingEmployees ? "..." : `$${totalSalary.toLocaleString()}`,
      icon: DollarSign,
    },
    {
      title: "Avg. Salary",
      value: loadingEmployees ? "..." : `$${Math.round(avgSalary).toLocaleString()}`,
      icon: TrendingUp,
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="mt-2 text-muted-foreground">
            Welcome to Employee Management System
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card
              key={stat.title}
              className="border-border bg-card transition-colors hover:bg-accent/50"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Users className="h-5 w-5" />
                Employees
              </CardTitle>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button asChild>
                <Link to="/employees">View All</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/employees/add">Add New</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Building2 className="h-5 w-5" />
                Departments
              </CardTitle>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button asChild>
                <Link to="/departments">View All</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/departments/add">Add New</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
