import React from 'react';
import { Card } from '@/components/ui/card';
import { Target, Users, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our Mission</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're building a world where talent is discovered based on real skills, not resumes and marks.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Real Skills Matter</h3>
              <p className="text-muted-foreground">
                We believe in validating actual capabilities, not just credentials
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="bg-accent/10 text-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Bridge the Gap</h3>
              <p className="text-muted-foreground">
                Connecting education with employment through data and insights
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Data-Driven Decisions</h3>
              <p className="text-muted-foreground">
                Empowering stakeholders with actionable intelligence
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">The Problem We're Solving</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Today's campus hiring system is broken. Colleges measure attendance and marks. 
                Students build resumes without knowing what companies need. Companies waste months 
                screening candidates who look good on paper but lack job-ready skills.
              </p>
              <p>
                SkillSync changes this. We create a transparent, skill-first pipeline where companies 
                define real requirements, students prove their capabilities through assessments, and 
                colleges track actual employability outcomes.
              </p>
              <p>
                The result? Students get jobs they're qualified for. Companies hire with confidence. 
                Colleges improve their placement rates with data-backed strategies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}