import { useState } from 'react';
import { ArrowLeft, GraduationCap, Clock, Award, BookOpen, Play, CheckCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Progress } from '../../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';

interface TrainingRecord {
  id: number | string;
  title: string;
  progress: number;
  duration: string;
  dueDate: string;
  status: 'In Progress' | 'Completed' | 'Not Started';
  type: 'Mandatory' | 'Recommended' | 'Optional';
}

interface CertificateRecord {
  id: number;
  title: string;
  issueDate: string;
  expiryDate: string;
  status: string;
}

interface EmployeeTrainingsProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTrainings({ onNavigate, userRole = 'employee' }: EmployeeTrainingsProps) {
  const trainingSeed: TrainingRecord[] = [
    { id: 1, title: 'Cybersecurity Fundamentals', progress: 45, duration: '6 hours', dueDate: '2027-01-08', status: 'In Progress', type: 'Mandatory' },
    { id: 2, title: 'Advanced React Patterns', progress: 80, duration: '8 hours', dueDate: '2027-01-15', status: 'In Progress', type: 'Recommended' },
    { id: 3, title: 'Leadership Skills Workshop', progress: 100, duration: '4 hours', dueDate: '2026-12-10', status: 'Completed', type: 'Optional' },
    { id: 4, title: 'Data Privacy & GDPR', progress: 0, duration: '3 hours', dueDate: '2027-01-20', status: 'Not Started', type: 'Mandatory' },
  ];
  const { records: myTrainings, updateRecords: updateTrainings, isLoading: trainingsLoading } = usePortalCollection<TrainingRecord>('employee', 'learning-records', trainingSeed);
  const [selectedTraining, setSelectedTraining] = useState<TrainingRecord | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateRecord | null>(null);

  const availableCourses = [
    { id: 1, title: 'Cloud Architecture on AWS', duration: '10 hours', rating: 4.8, enrolled: 234, category: 'Technical' },
    { id: 2, title: 'Agile Project Management', duration: '6 hours', rating: 4.6, enrolled: 456, category: 'Management' },
    { id: 3, title: 'Effective Communication Skills', duration: '4 hours', rating: 4.7, enrolled: 589, category: 'Soft Skills' },
    { id: 4, title: 'Machine Learning Basics', duration: '12 hours', rating: 4.9, enrolled: 123, category: 'Technical' },
  ];

  const certifications: CertificateRecord[] = [
    { id: 1, title: 'AWS Certified Solutions Architect', issueDate: '2024-03-15', expiryDate: '2027-03-15', status: 'Active' },
    { id: 2, title: 'Professional Scrum Master (PSM I)', issueDate: '2023-11-20', expiryDate: '-', status: 'Active' },
  ];

  const newCompletedTrainings = myTrainings.filter((training) => typeof training.id === 'string' && training.status === 'Completed');
  const learningStats = {
    hoursCompleted: 45 + newCompletedTrainings.reduce((total, training) => total + (Number.parseInt(training.duration, 10) || 0), 0),
    coursesCompleted: 8 + newCompletedTrainings.length,
    certifications: 2,
    currentStreak: 7,
  };

  const handleTrainingProgress = async (training: TrainingRecord) => {
    const progress = Math.min(100, training.progress + 25);
    const status: TrainingRecord['status'] = progress === 100 ? 'Completed' : 'In Progress';
    try {
      const saved = await updateTrainings((current) => current.map((item) => (
        item.id === training.id ? { ...item, progress, status } : item
      )));
      if (saved) toast.success(status === 'Completed' ? 'Training completed and saved in this browser.' : 'Training progress saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save training progress.');
    }
  };

  const handleEnrollment = async (course: (typeof availableCourses)[number]) => {
    if (myTrainings.some((training) => training.title === course.title)) {
      toast.info('You are already enrolled in this course.');
      return;
    }
    try {
      const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      const saved = await updateTrainings((current) => [{
        id: `course-${course.id}`,
        title: course.title,
        progress: 0,
        duration: course.duration,
        dueDate,
        status: 'Not Started',
        type: 'Optional',
      }, ...current]);
      if (saved) toast.success('Course enrollment saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to enroll in this course.');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-trainings" userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center">
            <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">Learning & Development</h1>
              <p className="text-gray-600">Enhance your skills with our training programs</p>
            </div>

            {/* Learning Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Hours Completed</p>
                      <p className="text-2xl">{learningStats.hoursCompleted}</p>
                    </div>
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Courses Completed</p>
                      <p className="text-2xl">{learningStats.coursesCompleted}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Certifications</p>
                      <p className="text-2xl">{learningStats.certifications}</p>
                    </div>
                    <Award className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Learning Streak</p>
                      <p className="text-2xl">{learningStats.currentStreak} days</p>
                    </div>
                    <GraduationCap className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="mytrainings" className="space-y-6">
              <TabsList>
                <TabsTrigger value="mytrainings">My Trainings</TabsTrigger>
                <TabsTrigger value="catalog">Course Catalog</TabsTrigger>
                <TabsTrigger value="certifications">Certifications</TabsTrigger>
              </TabsList>

              <TabsContent value="mytrainings" className="space-y-4">
                {trainingsLoading && <p className="text-sm text-gray-600" role="status">Loading saved training records…</p>}
                {myTrainings.map((training) => (
                  <Card key={training.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3>{training.title}</h3>
                            <Badge variant={training.type === 'Mandatory' ? 'destructive' : training.type === 'Recommended' ? 'default' : 'secondary'}>
                              {training.type}
                            </Badge>
                            <Badge variant={training.status === 'Completed' ? 'default' : 'secondary'} className={training.status === 'Completed' ? 'bg-green-600' : ''}>
                              {training.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {training.duration}
                            </span>
                            <span>Due: {new Date(training.dueDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Button
                          className="bg-blue-600 hover:bg-blue-700"
                          disabled={trainingsLoading}
                          onClick={() => training.status === 'Completed' ? setSelectedTraining(training) : void handleTrainingProgress(training)}
                        >
                          {training.status === 'Completed' ? 'Review' : training.status === 'In Progress' ? 'Continue' : 'Start'}
                          <Play className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{training.progress}%</span>
                        </div>
                        <Progress value={training.progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="catalog">
                <div className="grid md:grid-cols-2 gap-6">
                  {availableCourses.map((course) => (
                    <Card key={course.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="mb-2">{course.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {course.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <Award className="h-4 w-4" />
                                {course.rating} rating
                              </span>
                            </div>
                            <Badge variant="secondary">{course.category}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t">
                          <span className="text-sm text-gray-600">{course.enrolled} enrolled</span>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={trainingsLoading || myTrainings.some((training) => training.title === course.title)}
                            onClick={() => void handleEnrollment(course)}
                          >
                            {myTrainings.some((training) => training.title === course.title) ? 'Enrolled' : 'Enroll Now'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="certifications">
                <div className="space-y-4">
                  {certifications.map((cert) => (
                    <Card key={cert.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 rounded-lg">
                              <Award className="h-8 w-8 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="mb-2">{cert.title}</h3>
                              <div className="space-y-1 text-sm text-gray-600">
                                <p>Issued: {new Date(cert.issueDate).toLocaleDateString()}</p>
                                {cert.expiryDate !== '-' && (
                                  <p>Expires: {new Date(cert.expiryDate).toLocaleDateString()}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Badge className="bg-green-600">{cert.status}</Badge>
                            <Button variant="outline" size="sm" onClick={() => setSelectedCertificate(cert)}>
                              View Certificate
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Dialog open={selectedTraining !== null} onOpenChange={(open) => {
        if (!open) setSelectedTraining(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedTraining?.title}</DialogTitle>
            <DialogDescription>Training progress is a local demonstration record, not a connected learning platform.</DialogDescription>
          </DialogHeader>
          {selectedTraining && (
            <div className="space-y-3">
              <p>Status: <span className="font-medium">{selectedTraining.status}</span></p>
              <p>Completion: <span className="font-medium">{selectedTraining.progress}%</span></p>
              <p>Duration: <span className="font-medium">{selectedTraining.duration}</span></p>
              <p>Due date: <span className="font-medium">{new Date(`${selectedTraining.dueDate}T00:00:00`).toLocaleDateString()}</span></p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={selectedCertificate !== null} onOpenChange={(open) => {
        if (!open) setSelectedCertificate(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedCertificate?.title}</DialogTitle>
            <DialogDescription>Illustrative certificate record. No official credential file is stored in this demo.</DialogDescription>
          </DialogHeader>
          {selectedCertificate && (
            <dl className="space-y-2">
              <div><dt className="text-sm text-gray-500">Status</dt><dd>{selectedCertificate.status}</dd></div>
              <div><dt className="text-sm text-gray-500">Issued</dt><dd>{new Date(`${selectedCertificate.issueDate}T00:00:00`).toLocaleDateString()}</dd></div>
              {selectedCertificate.expiryDate !== '-' && <div><dt className="text-sm text-gray-500">Expires</dt><dd>{new Date(`${selectedCertificate.expiryDate}T00:00:00`).toLocaleDateString()}</dd></div>}
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
