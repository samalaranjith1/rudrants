import { ArrowLeft, GraduationCap, Clock, Award, BookOpen, Play, CheckCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { notifyDemoAction } from '../portalDemo';
import { Progress } from '../../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';

interface EmployeeTrainingsProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTrainings({ onNavigate, userRole = 'employee' }: EmployeeTrainingsProps) {
  const myTrainings = [
    { id: 1, title: 'Cybersecurity Fundamentals', progress: 45, duration: '6 hours', dueDate: '2024-12-20', status: 'In Progress', type: 'Mandatory' },
    { id: 2, title: 'Advanced React Patterns', progress: 80, duration: '8 hours', dueDate: '2024-12-25', status: 'In Progress', type: 'Recommended' },
    { id: 3, title: 'Leadership Skills Workshop', progress: 100, duration: '4 hours', dueDate: '2024-12-01', status: 'Completed', type: 'Optional' },
    { id: 4, title: 'Data Privacy & GDPR', progress: 0, duration: '3 hours', dueDate: '2024-12-30', status: 'Not Started', type: 'Mandatory' },
  ];

  const availableCourses = [
    { id: 1, title: 'Cloud Architecture on AWS', duration: '10 hours', rating: 4.8, enrolled: 234, category: 'Technical' },
    { id: 2, title: 'Agile Project Management', duration: '6 hours', rating: 4.6, enrolled: 456, category: 'Management' },
    { id: 3, title: 'Effective Communication Skills', duration: '4 hours', rating: 4.7, enrolled: 589, category: 'Soft Skills' },
    { id: 4, title: 'Machine Learning Basics', duration: '12 hours', rating: 4.9, enrolled: 123, category: 'Technical' },
  ];

  const certifications = [
    { id: 1, title: 'AWS Certified Solutions Architect', issueDate: '2024-03-15', expiryDate: '2027-03-15', status: 'Active' },
    { id: 2, title: 'Professional Scrum Master (PSM I)', issueDate: '2023-11-20', expiryDate: '-', status: 'Active' },
  ];

  const learningStats = {
    hoursCompleted: 45,
    coursesCompleted: 8,
    certifications: 2,
    currentStreak: 7,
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
                        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction(`${training.status === 'Completed' ? 'Training review' : 'Training launch'}`)}>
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
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Course enrollment')}>
                            Enroll Now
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
                            <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Certificate viewing')}>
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
    </div>
  );
}
