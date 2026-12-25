import { useState } from 'react';
import { ArrowLeft, CheckCircle, Circle, Clock } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { EmployeeSidebar } from './EmployeeSidebar';
import { notifyDemoAction } from '../portalDemo';

interface EmployeeTasksProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTasks({ onNavigate, userRole = 'employee' }: EmployeeTasksProps) {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Complete API Documentation',
      project: 'Cloud Migration',
      priority: 'High',
      dueDate: '2025-11-06',
      status: 'In Progress',
      completed: false,
    },
    {
      id: 2,
      title: 'Review Code Changes',
      project: 'Mobile App Development',
      priority: 'Medium',
      dueDate: '2025-11-05',
      status: 'Pending',
      completed: false,
    },
    {
      id: 3,
      title: 'Update Database Schema',
      project: 'Data Analytics Platform',
      priority: 'High',
      dueDate: '2025-11-04',
      status: 'Overdue',
      completed: false,
    },
    {
      id: 4,
      title: 'Prepare Presentation Slides',
      project: 'Cloud Migration',
      priority: 'Low',
      dueDate: '2025-11-10',
      status: 'Pending',
      completed: false,
    },
    {
      id: 5,
      title: 'Fix Login Bug',
      project: 'Mobile App Development',
      priority: 'Critical',
      dueDate: '2025-11-04',
      status: 'Completed',
      completed: true,
    },
  ]);

  const toggleTask = (taskId: number) => {
    setTasks((current) => current.map((task) => (
      task.id === taskId
        ? { ...task, completed: !task.completed, status: task.completed ? 'Pending' : 'Completed' }
        : task
    )));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'text-red-600 bg-red-50';
      case 'High':
        return 'text-orange-600 bg-orange-50';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'Low':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="default" className="bg-green-600">Completed</Badge>;
      case 'In Progress':
        return <Badge variant="default" className="bg-blue-600">In Progress</Badge>;
      case 'Overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-tasks" userRole={userRole} />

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
              <h1 className="mb-2">My Tasks</h1>
              <p className="text-gray-600">Manage and track your assigned tasks</p>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-600 mb-2">Total Tasks</p>
                  <p className="text-2xl">{tasks.length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-600 mb-2">In Progress</p>
                  <p className="text-2xl text-blue-600">{tasks.filter(t => t.status === 'In Progress').length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-600 mb-2">Completed</p>
                  <p className="text-2xl text-green-600">{tasks.filter(t => t.completed).length}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-600 mb-2">Overdue</p>
                  <p className="text-2xl text-red-600">{tasks.filter(t => t.status === 'Overdue').length}</p>
                </CardContent>
              </Card>
            </div>

            {/* Tasks List */}
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All Tasks</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {tasks.map((task) => (
                  <Card key={task.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <button
                            type="button"
                            className="mt-1"
                            aria-label={`${task.completed ? 'Mark incomplete' : 'Mark complete'}: ${task.title}`}
                            onClick={() => toggleTask(task.id)}
                          >
                            {task.completed ? (
                              <CheckCircle className="h-6 w-6 text-green-600" />
                            ) : (
                              <Circle className="h-6 w-6 text-gray-400" />
                            )}
                          </button>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className={task.completed ? 'line-through text-gray-500' : ''}>
                                {task.title}
                              </h3>
                              {getStatusBadge(task.status)}
                              <Badge className={getPriorityColor(task.priority)}>
                                {task.priority}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2">{task.project}</p>
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="h-4 w-4 mr-1" />
                              Due: {new Date(task.dueDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Task details')}>
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="pending">
                {tasks.filter(t => t.status === 'Pending').map((task) => (
                  <Card key={task.id} className="mb-4">
                    <CardContent className="p-6">
                      <h3 className="mb-2">{task.title}</h3>
                      <p className="text-gray-600">{task.project}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="in-progress">
                {tasks.filter(t => t.status === 'In Progress').map((task) => (
                  <Card key={task.id} className="mb-4">
                    <CardContent className="p-6">
                      <h3 className="mb-2">{task.title}</h3>
                      <p className="text-gray-600">{task.project}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="completed">
                {tasks.filter(t => t.completed).map((task) => (
                  <Card key={task.id} className="mb-4">
                    <CardContent className="p-6">
                      <h3 className="mb-2 line-through text-gray-500">{task.title}</h3>
                      <p className="text-gray-600">{task.project}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}