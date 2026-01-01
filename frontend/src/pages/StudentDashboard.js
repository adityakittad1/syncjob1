import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { studentApi, tasksApi, skillsApi } from '@/utils/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { TrendingUp, Award, Target, BookOpen, ChevronRight } from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [skills, setSkills] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profileRes, tasksRes, skillsRes] = await Promise.all([
        studentApi.getProfile(),
        tasksApi.getAll(),
        skillsApi.getAll()
      ]);
      setProfile(profileRes.data);
      setTasks(tasksRes.data);
      setSkills(skillsRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const handleSubmitTask = async () => {
    if (!answer.trim()) {
      toast.error('Please provide an answer');
      return;
    }

    setLoading(true);
    try {
      const result = await tasksApi.submit({ task_id: selectedTask.id, answer });
      toast.success(`Great! You scored ${result.data.score}`);
      setSelectedTask(null);
      setAnswer('');
      loadData();
    } catch (error) {
      toast.error('Failed to submit task');
    }
    setLoading(false);
  };

  const getSkillName = (skillId) => {
    const skill = skills.find(s => s.id === skillId);
    return skill ? skill.name : skillId;
  };

  const readinessColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (!profile) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div className="min-h-screen bg-muted/20" data-testid="student-dashboard">
      <div className="border-b bg-white">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-foreground" data-testid="dashboard-title">Student Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {user.name}</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card data-testid="readiness-score-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Job Readiness</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${readinessColor(profile.job_readiness_score)}`}>
                {profile.job_readiness_score}%
              </div>
              <Progress value={profile.job_readiness_score} className="mt-2" />
            </CardContent>
          </Card>

          <Card data-testid="skills-mastered-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skills Mastered</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{Object.keys(profile.skill_scores || {}).length}</div>
              <p className="text-xs text-muted-foreground mt-1">Out of {skills.length} available</p>
            </CardContent>
          </Card>

          <Card data-testid="tasks-completed-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{profile.completed_tasks?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Keep going!</p>
            </CardContent>
          </Card>

          <Card data-testid="badges-earned-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{profile.badges?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Achievements</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList>
            <TabsTrigger value="tasks" data-testid="tab-tasks">Available Tasks</TabsTrigger>
            <TabsTrigger value="skills" data-testid="tab-skills">My Skills</TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Skill Assessment Tasks</CardTitle>
                <CardDescription>Complete tasks to improve your skill scores and job readiness</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tasks.slice(0, 6).map((task) => (
                    <Card key={task.id} className="hover:shadow-md transition-shadow" data-testid={`task-card-${task.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg">{task.title}</CardTitle>
                            <CardDescription className="mt-1">{getSkillName(task.skill_id)}</CardDescription>
                          </div>
                          <Badge variant="outline">
                            Level {task.difficulty}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{task.description}</p>
                        <Button 
                          onClick={() => setSelectedTask(task)} 
                          size="sm" 
                          className="w-full"
                          data-testid={`start-task-${task.id}`}
                          disabled={profile.completed_tasks?.includes(task.id)}
                        >
                          {profile.completed_tasks?.includes(task.id) ? 'Completed' : 'Start Task'}
                          <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Skill Scores</CardTitle>
                <CardDescription>Track your progress across different skills</CardDescription>
              </CardHeader>
              <CardContent>
                {Object.keys(profile.skill_scores || {}).length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Complete tasks to start building your skill profile</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {Object.entries(profile.skill_scores).map(([skillId, score]) => (
                      <div key={skillId} className="space-y-2" data-testid={`skill-score-${skillId}`}>
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{getSkillName(skillId)}</span>
                          <span className="text-sm font-bold">{score}%</span>
                        </div>
                        <Progress value={score} />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <DialogContent className="max-w-2xl" data-testid="task-dialog">
          {selectedTask && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedTask.title}</DialogTitle>
                <DialogDescription>{getSkillName(selectedTask.skill_id)} • Level {selectedTask.difficulty}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Case Study:</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedTask.case_study}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Your Answer:</h4>
                  <Textarea
                    placeholder="Type your solution here..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    rows={6}
                    data-testid="task-answer-input"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setSelectedTask(null)} data-testid="cancel-task-button">
                    Cancel
                  </Button>
                  <Button onClick={handleSubmitTask} disabled={loading} data-testid="submit-task-button">
                    {loading ? 'Submitting...' : 'Submit Answer'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}