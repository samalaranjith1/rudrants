import { useState } from 'react';
import { ArrowLeft, Plus, MessageSquare, AlertCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../ui/dialog';
import { toast } from 'sonner@2.0.3';

interface ClientTicketsProps {
  onNavigate: (page: string) => void;
}

export function ClientTickets({ onNavigate }: ClientTicketsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    priority: '',
    category: '',
    description: '',
  });

  const [tickets, setTickets] = useState([
    {
      id: 'TKT-456',
      subject: 'API Integration Issue',
      category: 'Technical',
      priority: 'High',
      status: 'Open',
      createdDate: '2025-11-04',
      lastUpdate: '2025-11-04',
      assignedTo: 'John Smith',
      messages: 3,
    },
    {
      id: 'TKT-457',
      subject: 'Dashboard Access Request',
      category: 'Access',
      priority: 'Medium',
      status: 'In Progress',
      createdDate: '2025-11-03',
      lastUpdate: '2025-11-04',
      assignedTo: 'Sarah Johnson',
      messages: 5,
    },
    {
      id: 'TKT-458',
      subject: 'Feature Request - Export Functionality',
      category: 'Feature Request',
      priority: 'Low',
      status: 'Resolved',
      createdDate: '2025-11-01',
      lastUpdate: '2025-11-03',
      assignedTo: 'Michael Chen',
      messages: 8,
    },
    {
      id: 'TKT-455',
      subject: 'Performance Issue on Mobile',
      category: 'Bug',
      priority: 'High',
      status: 'In Progress',
      createdDate: '2025-10-30',
      lastUpdate: '2025-11-04',
      assignedTo: 'Emily Rodriguez',
      messages: 12,
    },
  ]);

  const handleCreateTicket = () => {
    if (!newTicket.subject.trim() || !newTicket.priority || !newTicket.category || !newTicket.description.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    const categoryLabels: Record<string, string> = {
      technical: 'Technical Issue',
      bug: 'Bug Report',
      feature: 'Feature Request',
      access: 'Access Request',
      billing: 'Billing',
      other: 'Other',
    };
    const priorityLabels: Record<string, string> = {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical',
    };
    const createdDate = new Date().toISOString().slice(0, 10);
    setTickets((current) => [
      {
        id: `TKT-${459 + current.length - 4}`,
        subject: newTicket.subject.trim(),
        category: categoryLabels[newTicket.category],
        priority: priorityLabels[newTicket.priority],
        status: 'Open',
        createdDate,
        lastUpdate: createdDate,
        assignedTo: 'Unassigned',
        messages: 1,
      },
      ...current,
    ]);
    toast.info('Demo only: ticket added to this page session. It was not sent or saved.');
    setNewTicket({ subject: '', priority: '', category: '', description: '' });
    setIsDialogOpen(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'text-red-600';
      case 'Medium':
        return 'text-yellow-600';
      case 'Low':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <Badge variant="default">Open</Badge>;
      case 'In Progress':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-700">In Progress</Badge>;
      case 'Resolved':
        return <Badge variant="default" className="bg-green-600">Resolved</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={() => onNavigate('client-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-5 w-5 mr-2" />
                  New Ticket
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Support Ticket</DialogTitle>
                  <DialogDescription>
                    Demo only: this ticket stays in this page session and will not reach support.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="client-ticket-subject">Subject *</Label>
                    <Input
                      id="client-ticket-subject"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                      placeholder="Brief description of the issue"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="client-ticket-priority">Priority *</Label>
                      <Select value={newTicket.priority} onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}>
                        <SelectTrigger id="client-ticket-priority" className="mt-1">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="client-ticket-category">Category *</Label>
                      <Select value={newTicket.category} onValueChange={(value) => setNewTicket({ ...newTicket, category: value })}>
                        <SelectTrigger id="client-ticket-category" className="mt-1">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">Technical Issue</SelectItem>
                          <SelectItem value="bug">Bug Report</SelectItem>
                          <SelectItem value="feature">Feature Request</SelectItem>
                          <SelectItem value="access">Access Request</SelectItem>
                          <SelectItem value="billing">Billing</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="client-ticket-description">Description *</Label>
                    <Textarea
                      id="client-ticket-description"
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                      placeholder="Provide detailed information about your request"
                      className="mt-1 min-h-[150px]"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="button" onClick={handleCreateTicket} className="bg-blue-600 hover:bg-blue-700">
                      Create Ticket
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="mb-8">Support Tickets</h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-600 text-sm mb-2">Total Tickets</p>
              <p>{tickets.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-600 text-sm mb-2">Open</p>
              <p className="text-blue-600">{tickets.filter(t => t.status === 'Open').length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-600 text-sm mb-2">In Progress</p>
              <p className="text-orange-600">{tickets.filter(t => t.status === 'In Progress').length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-gray-600 text-sm mb-2">Resolved</p>
              <p className="text-green-600">{tickets.filter(t => t.status === 'Resolved').length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tickets List */}
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <AlertCircle className={`h-6 w-6 ${getPriorityColor(ticket.priority)} mt-1`} />
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3>{ticket.id}</h3>
                        {getStatusBadge(ticket.status)}
                        <Badge variant="outline">{ticket.priority}</Badge>
                      </div>
                      <p className="mb-1">{ticket.subject}</p>
                      <p className="text-sm text-gray-600">{ticket.category}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t">
                  <div className="flex items-center gap-6">
                    <span>Assigned to: {ticket.assignedTo}</span>
                    <span className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      {ticket.messages} messages
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span>Created: {new Date(ticket.createdDate).toLocaleDateString()}</span>
                    <span>Updated: {new Date(ticket.lastUpdate).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
