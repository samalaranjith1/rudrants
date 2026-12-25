import { useState } from 'react';
import { ArrowLeft, FolderOpen, Users, Calendar, Plus, Download, Search, CheckCircle2, MessageSquare } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { toast } from 'sonner@2.0.3';
import { BrandLogo } from '../../BrandLogo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { downloadDemoCsv } from '../portalDemo';
import { clientProjectRequestSeed, clientProjectSeed, type ClientProject, type ClientProjectRequest } from '../../../services/mocks/clientSeedData';

interface ClientProjectsProps {
  onNavigate: (page: string) => void;
}

export function ClientProjects({ onNavigate }: ClientProjectsProps) {
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestName, setRequestName] = useState('');
  const [requestDescription, setRequestDescription] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [reviewTarget, setReviewTarget] = useState<{ projectId: number; projectName: string; milestoneName: string } | null>(null);
  const [reviewFeedback, setReviewFeedback] = useState('');
  const [reviewRating, setReviewRating] = useState('5');
  const [isSavingReview, setIsSavingReview] = useState(false);
  const { records: projects, updateRecords: updateProjects, isLoading: projectsLoading } = usePortalCollection<ClientProject>('client', 'projects', clientProjectSeed);
  const { records: requests, updateRecords: updateRequests, isLoading: requestsLoading } = usePortalCollection<ClientProjectRequest>('client', 'project-requests', clientProjectRequestSeed);
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = `${project.name} ${project.description}`.toLowerCase().includes(projectSearch.trim().toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportProjects = () => {
    if (filteredProjects.length === 0) {
      toast.info('There are no matching projects to export.');
      return;
    }
    downloadDemoCsv(
      'rudrants-client-project-report.csv',
      ['Project', 'Status', 'Progress', 'Start Date', 'End Date', 'Budget', 'Spent', 'Milestones'],
      filteredProjects.map((project) => [
        project.name,
        project.status,
        `${project.progress}%`,
        project.startDate,
        project.endDate,
        project.budget,
        project.spent,
        project.milestones.map((milestone) => `${milestone.name}: ${milestone.completed ? 'Complete' : milestone.reviewStatus ?? 'In progress'}`).join('; '),
      ]),
    );
  };

  const handleMilestoneReview = async (decision: 'Approved' | 'Changes Requested') => {
    if (!reviewTarget) return;
    if (decision === 'Changes Requested' && !reviewFeedback.trim()) {
      toast.error('Add a short note describing the changes you need.');
      return;
    }

    setIsSavingReview(true);
    try {
      const reviewedAt = new Date().toISOString();
      const saved = await updateProjects((current) => current.map((project) => {
        if (project.id !== reviewTarget.projectId) return project;
        const milestones = project.milestones.map((milestone) => (
          milestone.name === reviewTarget.milestoneName
            ? {
              ...milestone,
              completed: decision === 'Approved',
              reviewStatus: decision,
              clientFeedback: reviewFeedback.trim(),
              clientSatisfaction: decision === 'Approved' ? Number(reviewRating) : milestone.clientSatisfaction,
              reviewedAt,
            }
            : milestone
        ));
        const completedMilestones = milestones.filter((milestone) => milestone.completed).length;
        const allMilestonesCompleted = milestones.length > 0 && completedMilestones === milestones.length;
        const updateText = decision === 'Approved'
          ? `Client approved the ${reviewTarget.milestoneName} deliverable.`
          : `Client requested changes to ${reviewTarget.milestoneName}: ${reviewFeedback.trim()}`;
        return {
          ...project,
          milestones,
          progress: decision === 'Approved' && milestones.length > 0
            ? Math.max(project.progress, Math.round((completedMilestones / milestones.length) * 100))
            : project.progress,
          status: decision === 'Approved' && allMilestonesCompleted ? 'Completed' : project.status,
          recentUpdates: [{ date: reviewedAt.slice(0, 10), update: updateText }, ...project.recentUpdates].slice(0, 6),
        };
      }));
      if (!saved) return;
      toast.success(decision === 'Approved'
        ? 'Deliverable approved and saved in this browser demo.'
        : 'Change request saved in this browser demo.');
      setReviewTarget(null);
      setReviewFeedback('');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the deliverable review.');
    } finally {
      setIsSavingReview(false);
    }
  };

  const handleProjectRequest = async () => {
    if (!requestName.trim() || !requestDescription.trim()) {
      toast.error('Enter a project name and describe what you need.');
      return;
    }
    const saved = await updateRequests((current) => [{
      id: crypto.randomUUID(),
      name: requestName.trim(),
      description: requestDescription.trim(),
      status: 'Requested',
      createdAt: new Date().toISOString(),
    }, ...current]);
    if (!saved) return;
    setRequestName('');
    setRequestDescription('');
    setRequestOpen(false);
    toast.success('Project request saved in this browser.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <BrandLogo compact showName />
              <Button variant="ghost" onClick={() => onNavigate('client-portal-dashboard')}>
                <ArrowLeft className="h-5 w-5 mr-2" />
                <span className="hidden sm:inline">Back to Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1>My Projects</h1>
            <p className="mt-1 text-sm text-gray-600">Track delivery, review project milestones, and manage new requests.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleExportProjects} disabled={projectsLoading}>
              <Download className="mr-2 h-4 w-4" />Export report
            </Button>
          <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="mr-2 h-4 w-4" />Request a Project</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request a project</DialogTitle>
                <DialogDescription>Your request will be saved to this browser&apos;s demo data.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="project-request-name">Project name</Label>
                  <Input id="project-request-name" value={requestName} onChange={(event) => setRequestName(event.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-request-description">What do you need?</Label>
                  <Textarea id="project-request-description" value={requestDescription} onChange={(event) => setRequestDescription(event.target.value)} rows={4} />
                </div>
                <Button onClick={handleProjectRequest} disabled={requestsLoading}>Save project request</Button>
              </div>
            </DialogContent>
          </Dialog>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              aria-label="Search projects"
              placeholder="Search projects by name or description"
              value={projectSearch}
              onChange={(event) => setProjectSearch(event.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger aria-label="Filter projects by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="in progress">In progress</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card className="mb-6">
          <CardHeader><CardTitle>Project Requests</CardTitle></CardHeader>
          <CardContent>
            {requests.length === 0 ? <p className="text-sm text-gray-600">No project requests yet.</p> : (
              <div className="space-y-3">
                {requests.map((request) => (
                  <div key={request.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4">
                    <div><p>{request.name}</p><p className="text-sm text-gray-600">{request.description}</p></div>
                    <Badge variant="secondary">{request.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          {filteredProjects.map((project) => (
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

                    <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-4">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-800">Budget utilization</p>
                          <p className="text-sm text-slate-600">{formatCurrency(project.spent)} of {formatCurrency(project.budget)} used</p>
                        </div>
                        <span className="text-sm font-semibold text-blue-800">
                          {project.budget > 0 ? Math.round((project.spent / project.budget) * 100) : 0}%
                        </span>
                      </div>
                      <Progress value={project.budget > 0 ? Math.min(100, (project.spent / project.budget) * 100) : 0} className="h-2" />
                      <p className="mt-2 text-xs text-slate-600">
                        {formatCurrency(Math.max(0, project.budget - project.spent))} remaining in the sample project budget.
                      </p>
                    </div>

                    {/* Project Info Grid */}
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                          <span className="text-sm">Project Manager</span>
                        </div>
                        <p className="text-sm">{project.projectManager ?? 'Assigned project manager'}</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <Users className="h-4 w-4 mr-2" />
                          <span className="text-sm">Team Size</span>
                        </div>
                        <p className="text-sm">{project.team} Members</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg sm:col-span-2 xl:col-span-1">
                        <div className="flex items-center text-gray-600 mb-2">
                          <span className="text-sm">Technology stack</span>
                        </div>
                        <p className="text-sm">{project.technologyStack?.join(', ') || 'Not specified'}</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <span className="text-sm">Budget</span>
                        </div>
                        <p className="text-sm">{formatCurrency(project.budget)}</p>
                      </div>

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center text-gray-600 mb-2">
                          <span className="text-sm">Spent</span>
                        </div>
                        <p className="text-sm">{formatCurrency(project.spent)}</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="milestones">
                    <div className="space-y-3">
                      {project.milestones.map((milestone, index) => {
                        const reviewStatus = milestone.reviewStatus ?? (milestone.completed ? 'Complete' : project.status === 'Review' ? 'Ready for review' : 'In progress');
                        return (
                        <div key={`${project.id}-${index}`} className="rounded-lg border bg-gray-50 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                              {milestone.completed
                                ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                                : <span className="h-5 w-5 shrink-0 rounded-full border-2 border-slate-300" />}
                              <span className={milestone.completed ? 'font-medium text-slate-600' : 'font-medium text-slate-800'}>
                                {milestone.name}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={milestone.reviewStatus === 'Changes Requested' ? 'destructive' : milestone.completed ? 'default' : 'secondary'}>
                                {reviewStatus}
                              </Badge>
                              {project.status === 'Review' && !milestone.completed && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setReviewTarget({ projectId: project.id, projectName: project.name, milestoneName: milestone.name });
                                    setReviewFeedback(milestone.clientFeedback ?? '');
                                    setReviewRating(String(milestone.clientSatisfaction ?? 5));
                                  }}
                                >
                                  <MessageSquare className="mr-2 h-4 w-4" />Review
                                </Button>
                              )}
                            </div>
                          </div>
                          {milestone.clientFeedback && (
                            <p className="ml-8 mt-2 text-sm text-slate-600">Your note: {milestone.clientFeedback}</p>
                          )}
                          {milestone.clientSatisfaction && (
                            <p className="ml-8 mt-1 text-xs text-violet-700">Client satisfaction: {milestone.clientSatisfaction}/5</p>
                          )}
                        </div>
                      );})}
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
          {filteredProjects.length === 0 && (
            <Card>
              <CardContent className="p-10 text-center">
                <FolderOpen className="mx-auto h-10 w-10 text-slate-400" />
                <p className="mt-3 font-medium text-slate-800">No projects match your filters</p>
                <p className="mt-1 text-sm text-slate-600">Try another search or choose a different status.</p>
                <Button className="mt-4" variant="outline" onClick={() => { setProjectSearch(''); setStatusFilter('all'); }}>
                  Clear filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      <Dialog open={reviewTarget !== null} onOpenChange={(open) => {
        if (!open) {
          setReviewTarget(null);
          setReviewFeedback('');
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review project deliverable</DialogTitle>
            <DialogDescription>
              {reviewTarget?.projectName} · {reviewTarget?.milestoneName}. Your choice is saved in this browser demo only.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="client-milestone-feedback">Review note</Label>
            <Textarea
              id="client-milestone-feedback"
              value={reviewFeedback}
              onChange={(event) => setReviewFeedback(event.target.value)}
              placeholder="Share feedback for the delivery team. Required if requesting changes."
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client-milestone-rating">Satisfaction rating (recorded on approval)</Label>
            <Select value={reviewRating} onValueChange={setReviewRating}>
              <SelectTrigger id="client-milestone-rating"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 — Excellent</SelectItem>
                <SelectItem value="4">4 — Good</SelectItem>
                <SelectItem value="3">3 — Meets expectations</SelectItem>
                <SelectItem value="2">2 — Needs improvement</SelectItem>
                <SelectItem value="1">1 — Unsatisfactory</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="outline" onClick={() => setReviewTarget(null)} disabled={isSavingReview}>Cancel</Button>
            <Button variant="outline" onClick={() => void handleMilestoneReview('Changes Requested')} disabled={isSavingReview}>
              Request changes
            </Button>
            <Button onClick={() => void handleMilestoneReview('Approved')} disabled={isSavingReview}>
              {isSavingReview ? 'Saving…' : 'Approve deliverable'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
