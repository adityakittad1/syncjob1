import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { collegeApi } from '@/utils/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, TrendingUp, Award, FileText, Download } from 'lucide-react';

const COLORS = ['hsl(221, 83%, 53%)', 'hsl(162, 94%, 30%)', 'hsl(0, 84%, 60%)', 'hsl(210, 40%, 50%)'];

export default function CollegeDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [deptStats, setDeptStats] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, deptRes] = await Promise.all([
        collegeApi.getStats(),
        collegeApi.getDepartmentStats()
      ]);
      setStats(statsRes.data);
      setDeptStats(deptRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const handleExportReport = () => {
    toast.success('Report export feature coming soon!');
  };

  if (!stats) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div className="min-h-screen bg-muted/20" data-testid="college-dashboard">
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="dashboard-title">College Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back, {user.name}</p>
            </div>
            <Button onClick={handleExportReport} data-testid="export-report-button">
              <Download className="w-4 h-4 mr-2" /> Export Report
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="total-students-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.total_students}</div>
              <p className="text-xs text-muted-foreground mt-1">Enrolled in program</p>
            </CardContent>
          </Card>

          <Card data-testid="avg-readiness-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Readiness Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stats.avg_readiness_score}%</div>
              <p className="text-xs text-muted-foreground mt-1">Across all students</p>
            </CardContent>
          </Card>

          <Card data-testid="placement-rate-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{stats.placement_rate}%</div>
              <p className="text-xs text-muted-foreground mt-1">This academic year</p>
            </CardContent>
          </Card>

          <Card data-testid="reports-generated-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Reports Generated</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">24</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card data-testid="department-chart-card">
            <CardHeader>
              <CardTitle>Department-wise Readiness</CardTitle>
              <CardDescription>Average job readiness scores by department</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deptStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="avg_readiness" fill="hsl(221, 83%, 53%)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card data-testid="department-distribution-card">
            <CardHeader>
              <CardTitle>Student Distribution</CardTitle>
              <CardDescription>Number of students per department</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={deptStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.department}: ${entry.students}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="students"
                  >
                    {deptStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card data-testid="top-skills-card">
          <CardHeader>
            <CardTitle>Top Skills Performance</CardTitle>
            <CardDescription>Most acquired skills among students</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.top_skills.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No skill data available yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {stats.top_skills.map((skill, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/30" data-testid={`top-skill-${index}`}>
                    <div>
                      <p className="font-semibold">{skill.skill_name}</p>
                      <p className="text-sm text-muted-foreground">{skill.student_count} students</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{skill.avg_score}%</p>
                      <p className="text-xs text-muted-foreground">Avg Score</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="mt-6" data-testid="insights-card">
          <CardHeader>
            <CardTitle>Key Insights & Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <div className="bg-primary/10 text-primary rounded-full p-1 mr-3 mt-0.5">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium">Computer Science leads in readiness</p>
                  <p className="text-muted-foreground">Consider replicating their training approach in other departments</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-accent/10 text-accent rounded-full p-1 mr-3 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium">Strong skill development in technical domains</p>
                  <p className="text-muted-foreground">Focus on soft skills and communication training for better outcomes</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-primary/10 text-primary rounded-full p-1 mr-3 mt-0.5">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium">Placement rate above industry average</p>
                  <p className="text-muted-foreground">Use this data for NAAC accreditation and promotional material</p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}