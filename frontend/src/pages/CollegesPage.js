import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BarChart3, Users, FileText, ArrowRight } from 'lucide-react';

export default function CollegesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(210, 40%, 98%) 0%, hsl(221, 83%, 97%) 100%)' }}>
        <div className="container mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Track Real Employability,
                <span className="text-primary"> Not Just Marks</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Get data-driven insights into student readiness, skill gaps, and placement outcomes.
              </p>
              <Link to="/signup">
                <Button size="lg">
                  Request Demo <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/35444254/pexels-photo-35444254.jpeg" 
                alt="College campus" 
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Transform Your Placement Cell</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Employability Index</h3>
              <p className="text-muted-foreground">Track batch-level readiness with department-wise analytics</p>
            </Card>
            <Card className="p-6">
              <div className="bg-accent/10 text-accent w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Skill Gap Analysis</h3>
              <p className="text-muted-foreground">Identify what skills your students need to develop</p>
            </Card>
            <Card className="p-6">
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">NAAC-Ready Reports</h3>
              <p className="text-muted-foreground">Export data for accreditation and management reviews</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}