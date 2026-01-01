import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { GraduationCap, LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'student': return '/dashboard/student';
      case 'company': return '/dashboard/company';
      case 'college': return '/dashboard/college';
      default: return '/login';
    }
  };

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50" data-testid="main-navbar">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group" data-testid="logo-link">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg transition-transform group-hover:scale-105">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-foreground">SkillSync</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/students" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-students">For Students</Link>
            <Link to="/companies" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-companies">For Companies</Link>
            <Link to="/colleges" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-colleges">For Colleges</Link>
            <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-about">About</Link>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to={getDashboardLink()}>
                  <Button variant="outline" data-testid="dashboard-button">Dashboard</Button>
                </Link>
                <Button onClick={handleLogout} variant="ghost" size="icon" data-testid="logout-button">
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" data-testid="login-button">Log In</Button>
                </Link>
                <Link to="/signup">
                  <Button data-testid="signup-button">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};