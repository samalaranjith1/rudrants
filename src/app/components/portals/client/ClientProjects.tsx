import { ArrowLeft, FolderOpen, Users, Calendar, AlertCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';

interface ClientProjectsProps {
  onNavigate: (page: string) => void;
}

export function ClientProjects({ onNavigate }: ClientProjectsProps) {
  const projects = [
    {
      id: 1,
      name: 'Cloud Migration Project',
      status: 'In Progress',
      progress: 75,
      startDate: '2025-06-01',
      endDate: '2025-12-15',
      team: 8,
      budget: '$150,000',
      spent: '$112,500',
      description: 'Migration of on-premise infrastructure to AWS cloud platform',
      milestones: [
        { name: 'Infrastructure Setup', completed: true },
        { name: 'Data Migration', completed: true },
        { name: 'Application Testing', completed: false },
        { name: 'Go-Live', completed: false },
      ],
      recentUpdates: [
        { date: '2025-11-03', update: 'Completed data migration for production database' },
        { date: '2025-11-01', update: 'Started UAT phase with client team' },
      ],
    },
    {
      id: 2,
      name: 'Mobile App Development',
      status: 'In Progress',
      progress: 45,
      startDate: '2025-08-15',
      endDate: '2026-01-30',
      team: 6,
      budget: '$200,000',
      spent: '$90,000',
      description: 'Native iOS and Android application for customer engagement',
      milestones: [
        { name: 'Design Completion', completed: true },
        { name: 'Backend Development', completed: false },
        { name: 'Mobile Development', completed: false },
        { name: 'Beta Testing', completed: false },
      ],
      recentUpdates: [
        { date: '2025-11-04', update: 'Completed UI/UX design review' },
        { date: '2025-10-28', update: 'Backend API development in progress' },
      ],
    },
    {
      id: 3,
      name: 'Data Analytics Platform',
      status: 'Review',
      progress: 90,
      startDate: '2025-04-01',
      endDate: '2025-11-25',
      team: 5,
      budget: '$180,000',
      spent: '$162,000',
      description: 'Business intelligence dashboard with real-time analytics',
      milestones: [
        { name: 'Requirements Gathering', completed: true },
        { name: 'Development', completed: true },
        { name: 'Testing & QA', completed: true },
        { name: 'Deployment', completed: false },
      ],
      recentUpdates: [
        { date: '2025-11-02', update: 'Final QA round completed successfully' },
        { date: '2025-10-30', update: 'Preparing for production deployment' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={() => onNavigate('client-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="mb-8">My Projects</h1>

        <div className="space-y-6">
          {projects.map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-3">
                      <FolderOpen className="h-6 w-6 text-blue-600" />
                      {project.name}
                    </CardTitle>
                    <p className="text-gray-600 mt-2">{project.description}</p>
                  </div>
                  <Badge variant={project.status === 'Review' ? 'secondary' : 'default'}>
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="milestones">Milestones</TabsTrigger>
                    <TabsTrigger value="updates">Updates</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    {/* Progress */}
                    <div>
                      <div className="flex justify-between mb-2">
                        <span>Overall Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} />
                    </div>

                    {/* Project Info Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="text-sm">Timeline</span>
                        </div>
                        <p className="text-sm">
                          {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <Users className="h-4 w-4 mr-2" />
                          <span className="text-sm">Team Size</span>
                        </div>
                        <p className="text-sm">{project.team} Members</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <span className="text-sm">Budget</span>
                        </div>
                        <p className="text-sm">{project.budget}</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <span className="text-sm">Spent</span>
                        </div>
                        <p className="text-sm">{project.spent}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="milestones">
                    <div className="space-y-3">
                      {project.milestones.map((milestone, index) => (
                        <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                          {milestone.completed ? (
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center mr-3">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          ) : (
                            <div className="w-6 h-6 border-2 border-gray-300 rounded-full mr-3" />
                          )}
                          <span className={milestone.completed ? 'text-gray-600' : ''}>
                            {milestone.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="updates">
                    <div className="space-y-4">
                      {project.recentUpdates.map((update, index) => (
                        <div key={index} className="p-4 border-l-4 border-blue-600 bg-gray-50">
                          <p className="text-sm text-gray-600 mb-1">
                            {new Date(update.date).toLocaleDateString()}
                          </p>
                          <p>{update.update}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
