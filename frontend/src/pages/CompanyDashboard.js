import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { companyApi, skillsApi } from '@/utils/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Briefcase, Users, Target, TrendingUp, Plus } from 'lucide-react';

export default function CompanyDashboard() {
  const { user } = useAuth();
  const [roles, setRoles] = useState([]);
  const [skills, setSkills] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [newRole, setNewRole] = useState({
    title: '',
    description: '',
    required_skills: {}
  });
  const [selectedSkill, setSelectedSkill] = useState('');
  const [skillWeight, setSkillWeight] = useState(5);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [rolesRes, skillsRes] = await Promise.all([
        companyApi.getRoles(),
        skillsApi.getAll()
      ]);
      setRoles(rolesRes.data);
      setSkills(skillsRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const handleCreateRole = async () => {
    if (!newRole.title || !newRole.description) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      await companyApi.createRole(newRole);
      toast.success('Role created successfully!');
      setShowCreateRole(false);
      setNewRole({ title: '', description: '', required_skills: {} });
      loadData();
    } catch (error) {
      toast.error('Failed to create role');
    }
  };

  const handleAddSkill = () => {
    if (!selectedSkill) return;
    setNewRole({
      ...newRole,
      required_skills: { ...newRole.required_skills, [selectedSkill]: skillWeight }
    });
    setSelectedSkill('');
    setSkillWeight(5);
  };

  const handleViewCandidates = async (role) => {
    try {
      const res = await companyApi.getCandidates(role.id);
      setCandidates(res.data);
      setSelectedRole(role);
    } catch (error) {
      toast.error('Failed to load candidates');
    }
  };

  const getSkillName = (skillId) => {
    const skill = skills.find(s => s.id === skillId);
    return skill ? skill.name : skillId;
  };

  return (
    <div className="min-h-screen bg-muted/20" data-testid="company-dashboard">
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="dashboard-title">Company Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back, {user.name}</p>
            </div>
            <Button onClick={() => setShowCreateRole(true)} data-testid="create-role-button">
              <Plus className="w-4 h-4 mr-2" /> Create Role
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="roles-count-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Roles</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{roles.length}</div>
            </CardContent>
          </Card>

          <Card data-testid="candidates-count-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">247</div>
            </CardContent>
          </Card>

          <Card data-testid="match-rate-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Match Rate</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">78%</div>
            </CardContent>
          </Card>

          <Card data-testid="time-saved-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">60%</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Roles</CardTitle>
            <CardDescription>Manage your job openings and view matched candidates</CardDescription>
          </CardHeader>
          <CardContent>
            {roles.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No roles created yet. Create your first role to get started.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {roles.map((role) => (
                  <Card key={role.id} className="hover:shadow-md transition-shadow" data-testid={`role-card-${role.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{role.title}</CardTitle>
                          <CardDescription className="mt-1">{role.description}</CardDescription>
                        </div>
                        <Button 
                          onClick={() => handleViewCandidates(role)} 
                          size="sm"
                          data-testid={`view-candidates-${role.id}`}
                        >
                          View Candidates
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-sm text-muted-foreground">Required Skills:</span>
                        {Object.entries(role.required_skills || {}).map(([skillId, weight]) => (
                          <Badge key={skillId} variant="secondary">
                            {getSkillName(skillId)} (Weight: {weight})
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={showCreateRole} onOpenChange={setShowCreateRole}>
        <DialogContent className="max-w-2xl" data-testid="create-role-dialog">
          <DialogHeader>
            <DialogTitle>Create New Role</DialogTitle>
            <DialogDescription>Define the role requirements and skill criteria</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role-title">Job Title</Label>
              <Input
                id="role-title"
                placeholder="e.g., Senior Frontend Developer"
                value={newRole.title}
                onChange={(e) => setNewRole({ ...newRole, title: e.target.value })}
                data-testid="role-title-input"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role-description">Description</Label>
              <Textarea
                id="role-description"
                placeholder="Describe the role..."
                value={newRole.description}
                onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                rows={3}
                data-testid="role-description-input"
              />
            </div>
            <div className="space-y-2">
              <Label>Required Skills</Label>
              <div className="flex gap-2">
                <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                  <SelectTrigger className="flex-1" data-testid="skill-select">
                    <SelectValue placeholder="Select skill" />
                  </SelectTrigger>
                  <SelectContent>
                    {skills.map((skill) => (
                      <SelectItem key={skill.id} value={skill.id}>
                        {skill.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={skillWeight}
                  onChange={(e) => setSkillWeight(parseInt(e.target.value))}
                  className="w-20"
                  data-testid="skill-weight-input"
                />
                <Button onClick={handleAddSkill} variant="outline" data-testid="add-skill-button">
                  Add
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {Object.entries(newRole.required_skills).map(([skillId, weight]) => (
                  <Badge key={skillId} variant="secondary">
                    {getSkillName(skillId)} ({weight})
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowCreateRole(false)} data-testid="cancel-create-role">
                Cancel
              </Button>
              <Button onClick={handleCreateRole} data-testid="submit-create-role">
                Create Role
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedRole} onOpenChange={() => setSelectedRole(null)}>
        <DialogContent className="max-w-4xl" data-testid="candidates-dialog">
          {selectedRole && (
            <>
              <DialogHeader>
                <DialogTitle>Candidates for {selectedRole.title}</DialogTitle>
                <DialogDescription>Ranked by skill match percentage</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {candidates.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No candidates found</p>
                ) : (
                  candidates.map((candidate) => (
                    <Card key={candidate.id} data-testid={`candidate-card-${candidate.id}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-base">{candidate.name}</CardTitle>
                            <CardDescription>{candidate.email}</CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{candidate.match_percentage}%</div>
                            <p className="text-xs text-muted-foreground">Match Score</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Job Readiness: <span className="font-semibold">{candidate.job_readiness_score}%</span></p>
                          </div>
                          <Button size="sm" data-testid={`shortlist-${candidate.id}`}>Shortlist</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}