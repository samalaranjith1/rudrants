import { 
  FolderOpen, FileText, DollarSign, MessageSquare, 
  Bell, Settings, LogOut, Calendar, TrendingUp, AlertCircle
} from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { BrandLogo } from '../../BrandLogo';
import { notifyDemoAction } from '../portalDemo';

interface ClientDashboardProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function ClientDashboard({ onNavigate, onLogout }: ClientDashboardProps) {
  const projects = [
    { 
      name: 'Cloud Migration', 
      progress: 75, 
      status: 'In Progress',
      dueDate: 'Dec 15, 2025',
      team: 8
    },
    { 
      name: 'Mobile App Development', 
      progress: 45, 
      status: 'In Progress',
      dueDate: 'Jan 30, 2026',
      team: 6
    },
    { 
      name: 'Data Analytics Platform', 
      progress: 90, 
      status: 'Review',
      dueDate: 'Nov 25, 2025',
      team: 5
    },
  ];

  const recentInvoices = [
    { id: 'INV-2025-001', amount: '$15,000', status: 'Paid', date: 'Nov 1, 2025' },
    { id: 'INV-2025-002', amount: '$22,500', status: 'Pending', date: 'Nov 15, 2025' },
    { id: 'INV-2025-003', amount: '$18,000', status: 'Overdue', date: 'Oct 30, 2025' },
  ];

  const supportTickets = [
    { id: 'TKT-456', subject: 'API Integration Issue', status: 'Open', priority: 'High' },
    { id: 'TKT-457', subject: 'Dashboard Access Request', status: 'In Progress', priority: 'Medium' },
    { id: 'TKT-458', subject: 'Feature Request', status: 'Resolved', priority: 'Low' },
  ];

  const handleLogout = () => {
    onLogout();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-white border border-gray-200 px-2 py-1 rounded mr-4">
                <BrandLogo compact />
              </div>
              <h1>Client Portal</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" aria-label="Notifications" onClick={() => notifyDemoAction('Notifications')}>
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Portal settings" onClick={() => notifyDemoAction('Portal settings')}>
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-5 w-5 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="mb-2">Welcome back, Acme Corporation!</h2>
          <p className="text-gray-600">Track your projects and manage your account.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Active Projects</p>
                  <p className="mt-1">3</p>
                </div>
                <FolderOpen className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Spent</p>
                  <p className="mt-1">$125,000</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Open Tickets</p>
                  <p className="mt-1">2</p>
                </div>
                <MessageSquare className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending Invoices</p>
                  <p className="mt-1">1</p>
                </div>
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                onClick={() => onNavigate('client-portal-projects')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <FolderOpen className="h-6 w-6 mb-2 text-blue-600" />
                <span>View Projects</span>
              </Button>
              <Button
                onClick={() => onNavigate('client-portal-invoices')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <FileText className="h-6 w-6 mb-2 text-green-600" />
                <span>Invoices</span>
              </Button>
              <Button
                onClick={() => onNavigate('client-portal-tickets')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <MessageSquare className="h-6 w-6 mb-2 text-orange-600" />
                <span>Support</span>
              </Button>
              <Button
                onClick={() => onNavigate('client-portal-documents')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center"
              >
                <FileText className="h-6 w-6 mb-2 text-purple-600" />
                <span>Documents</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Active Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.map((project, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="mb-1">{project.name}</h4>
                        <p className="text-sm text-gray-600">Due: {project.dueDate}</p>
                      </div>
                      <Badge variant={project.status === 'Review' ? 'secondary' : 'default'}>
                        {project.status}
                      </Badge>
                    </div>
                    <Progress value={project.progress} className="mb-2" />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{project.progress}% Complete</span>
                      <span>{project.team} Team Members</span>
                    </div>
                  </div>
                ))}
                <Button 
                  onClick={() => onNavigate('client-portal-projects')}
                  variant="outline" 
                  className="w-full"
                >
                  View All Projects
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Invoices */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Invoices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentInvoices.map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p>{invoice.id}</p>
                      <p className="text-sm text-gray-600">{invoice.date}</p>
                    </div>
                    <div className="text-right">
                      <p>{invoice.amount}</p>
                      <Badge 
                        variant={
                          invoice.status === 'Paid' ? 'default' :
                          invoice.status === 'Pending' ? 'secondary' :
                          'destructive'
                        }
                        className="mt-1"
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button 
                  onClick={() => onNavigate('client-portal-invoices')}
                  variant="outline" 
                  className="w-full"
                >
                  View All Invoices
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Support Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Support Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {supportTickets.map((ticket, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <AlertCircle className={`h-5 w-5 ${
                      ticket.priority === 'High' ? 'text-red-600' :
                      ticket.priority === 'Medium' ? 'text-yellow-600' :
                      'text-green-600'
                    }`} />
                    <div>
                      <p>{ticket.id}</p>
                      <p className="text-sm text-gray-600">{ticket.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{ticket.priority}</Badge>
                    <Badge variant={ticket.status === 'Resolved' ? 'default' : 'secondary'}>
                      {ticket.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button 
                onClick={() => onNavigate('client-portal-tickets')}
                variant="outline" 
                className="w-full"
              >
                View All Tickets
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
