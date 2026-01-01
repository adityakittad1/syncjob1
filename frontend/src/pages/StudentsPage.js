import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Target, TrendingUp, Award, ArrowRight } from 'lucide-react';

export default function StudentsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(210, 40%, 98%) 0%, hsl(221, 83%, 97%) 100%)' }}>
        <div className="container mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Prove Your Skills,
                <span className="text-primary"> Land Your Dream Job</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                No more resumes. No more guesswork. Build a verified skill profile that companies trust.
              </p>
              <Link to="/signup">
                <Button size="lg">
                  Start Building Profile <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/5965970/pexels-photo-5965970.jpeg" 
                alt="Student working" 
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Choose Your Path</h3>
              <p className="text-muted-foreground">Select your career interests and see what companies are looking for</p>
            </Card>
            <Card className="p-6">
              <div className="bg-accent/10 text-accent w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Complete Real Tasks</h3>
              <p className="text-muted-foreground">Solve real-world challenges to validate your skills</p>
            </Card>
            <Card className="p-6">
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get Discovered</h3>
              <p className="text-muted-foreground">Companies find you based on verified skills, not resumes</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}