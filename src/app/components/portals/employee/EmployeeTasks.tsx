import { useState } from 'react';
import { ArrowLeft, CheckCircle, Circle, Clock } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { EmployeeSidebar } from './EmployeeSidebar';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { employeeTaskSeed, type EmployeeTask } from '../../../services/mocks/employeeSeedData';

interface EmployeeTasksProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTasks({ onNavigate, userRole = 'employee' }: EmployeeTasksProps) {
  const { records: tasks, updateRecords: updateTasks } = usePortalCollection<EmployeeTask>('employee', 'tasks', employeeTaskSeed);
  const [selectedTask, setSelectedTask] = useState<EmployeeTask | null>(null);

  const toggleTask = async (taskId: number) => {
    try {
      const saved = await updateTasks((current) => current.map((task) => (
        task.id === taskId
          ? { ...task, completed: !task.completed, status: task.completed ? 'Pending' : 'Completed' }
          : task
      )));
      if (saved) toast.success('Task status saved in this browser.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the task status.');
    }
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
                            onClick={() => void toggleTask(task.id)}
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
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedTask(task)}
                        >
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

          <Dialog open={selectedTask !== null} onOpenChange={(open) => {
            if (!open) setSelectedTask(null);
          }}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{selectedTask?.title}</DialogTitle>
                <DialogDescription>Task details from your illustrative employee workspace.</DialogDescription>
              </DialogHeader>
              {selectedTask && (
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div><dt className="text-sm text-gray-500">Project</dt><dd className="font-medium">{selectedTask.project}</dd></div>
                  <div><dt className="text-sm text-gray-500">Priority</dt><dd className="font-medium">{selectedTask.priority}</dd></div>
                  <div><dt className="text-sm text-gray-500">Due date</dt><dd className="font-medium">{new Date(`${selectedTask.dueDate}T00:00:00`).toLocaleDateString()}</dd></div>
                  <div><dt className="text-sm text-gray-500">Status</dt><dd className="font-medium">{selectedTask.status}</dd></div>
                </dl>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}