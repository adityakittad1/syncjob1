import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Target, Users, TrendingUp, CheckCircle, BarChart3, Building2 } from 'lucide-react';

export default function Homepage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(210, 40%, 98%) 0%, hsl(221, 83%, 97%) 100%)' }} data-testid="hero-section">
        <div className="container mx-auto px-6 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium" data-testid="hero-badge">
                Redefining Campus Hiring
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="hero-title">
                From Skills to Jobs,
                <span className="text-primary"> Not Resumes</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="hero-description">
                Bridge the gap between colleges, students, and companies with real skill validation and job readiness intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="hero-cta-primary">
                    Get Started <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="hero-cta-secondary">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/8217198/pexels-photo-8217198.jpeg" 
                alt="Students collaborating" 
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                data-testid="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="problem-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="problem-title">The Core Problem</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Current campus hiring systems measure quantity, not quality</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow" data-testid="problem-card-1">
              <div className="bg-red-100 text-red-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Colleges Don't Know</h3>
              <p className="text-muted-foreground">Real employability of students beyond marks and attendance</p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow" data-testid="problem-card-2">
              <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Students Don't Know</h3>
              <p className="text-muted-foreground">What companies actually expect and which skills matter</p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow" data-testid="problem-card-3">
              <div className="bg-yellow-100 text-yellow-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Companies Don't Trust</h3>
              <p className="text-muted-foreground">Campus hiring without validated skill assessment</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30" data-testid="solution-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="solution-title">The SkillSync Solution</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">A skill-to-job pipeline that validates real capabilities</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4" data-testid="solution-step-1">
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">1</div>
              <h3 className="text-xl font-semibold">Companies Define Real Skills</h3>
              <p className="text-muted-foreground">Create roles with required skills, weightage, and real-world assessment tasks</p>
            </div>
            <div className="space-y-4" data-testid="solution-step-2">
              <div className="bg-accent text-accent-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">2</div>
              <h3 className="text-xl font-semibold">Students Prove Skills</h3>
              <p className="text-muted-foreground">Complete role-aligned tasks and get skill scores with job readiness metrics</p>
            </div>
            <div className="space-y-4" data-testid="solution-step-3">
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">3</div>
              <h3 className="text-xl font-semibold">Colleges Track Outcomes</h3>
              <p className="text-muted-foreground">Monitor employability index, skill gaps, and placement readiness with data</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white" data-testid="outcomes-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="outcomes-title">Measurable Outcomes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center" data-testid="outcome-card-1">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">85%</div>
              <p className="text-sm text-muted-foreground">Higher Placement Rate</p>
            </Card>
            <Card className="p-6 text-center" data-testid="outcome-card-2">
              <BarChart3 className="w-8 h-8 text-accent mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">60%</div>
              <p className="text-sm text-muted-foreground">Time Saved in Hiring</p>
            </Card>
            <Card className="p-6 text-center" data-testid="outcome-card-3">
              <CheckCircle className="w-8 h-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">90%</div>
              <p className="text-sm text-muted-foreground">Skill Match Accuracy</p>
            </Card>
            <Card className="p-6 text-center" data-testid="outcome-card-4">
              <Users className="w-8 h-8 text-accent mx-auto mb-4" />
              <div className="text-3xl font-bold text-foreground mb-2">10k+</div>
              <p className="text-sm text-muted-foreground">Students Ready</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground" data-testid="cta-section">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="cta-title">Ready to Transform Campus Hiring?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">Join the skill-to-job revolution and make data-driven placement decisions</p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" data-testid="cta-button">
              Start Your Journey <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="bg-muted py-12" data-testid="footer">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">SkillSync</h3>
              <p className="text-sm text-muted-foreground">Bridging the gap between education and employment</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/students" className="text-muted-foreground hover:text-foreground">Students</Link></li>
                <li><Link to="/companies" className="text-muted-foreground hover:text-foreground">Companies</Link></li>
                <li><Link to="/colleges" className="text-muted-foreground hover:text-foreground">Colleges</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-muted-foreground">Privacy Policy</li>
                <li className="text-muted-foreground">Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2025 SkillSync. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}