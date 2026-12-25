import { useState } from 'react';
import { ArrowLeft, Plus, MessageSquare, Laptop, Wifi, Monitor, Mail } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { employeeSupportTicketSeed, type EmployeeSupportTicket } from '../../../services/mocks/employeeSeedData';

interface EmployeeITSupportProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeITSupport({ onNavigate, userRole = 'employee' }: EmployeeITSupportProps) {
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<EmployeeSupportTicket | null>(null);
  const [knowledgeBaseOpen, setKnowledgeBaseOpen] = useState(false);

  const { records: tickets, updateRecords: updateTickets } = usePortalCollection<EmployeeSupportTicket>('employee', 'support-tickets', employeeSupportTicketSeed);

  const quickActions = [
    { title: 'Reset Password', icon: Mail, description: 'Reset your email or system password', category: 'access' },
    { title: 'Request Software', icon: Monitor, description: 'Request new software installation', category: 'software' },
    { title: 'Report Hardware Issue', icon: Laptop, description: 'Report laptop or hardware problems', category: 'hardware' },
    { title: 'Network Issues', icon: Wifi, description: 'Report connectivity problems', category: 'network' },
  ];

  const handleSubmit = async () => {
    if (!category || !priority || !subject.trim() || !description.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    const categoryLabels: Record<string, string> = {
      hardware: 'Hardware Issue',
      software: 'Software/Application',
      network: 'Network/Connectivity',
      email: 'Email & Communication',
      access: 'Access & Permissions',
      other: 'Other',
    };
    const priorityLabels: Record<string, string> = {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical',
    };
    const createdOn = new Date().toISOString().slice(0, 10);
    const saved = await updateTickets((current) => [
      {
        id: `TKT-${Math.max(1234, ...current.map((ticket) => Number(ticket.id.replace('TKT-', '')))) + 1}`,
        subject: subject.trim(),
        category: categoryLabels[category],
        priority: priorityLabels[priority],
        status: 'Open',
        createdOn,
        assignedTo: 'Unassigned',
        description: description.trim(),
      },
      ...current,
    ]);
    if (!saved) return;
    toast.success('Support ticket saved in this browser.');
    setCategory('');
    setPriority('');
    setSubject('');
    setDescription('');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-it-support" userRole={userRole} />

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
              <h1 className="mb-2">IT Support & Service Desk</h1>
              <p className="text-gray-600">Get help with technical issues and IT requests</p>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3">
                        <Icon className="h-8 w-8 text-blue-600" />
                      </div>
                      <h4 className="mb-2">{action.title}</h4>
                      <p className="text-sm text-gray-600">{action.description}</p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4 w-full"
                        onClick={() => {
                          setCategory(action.category);
                          setSubject(action.title);
                          document.getElementById('employee-support-ticket-form')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        Use template
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Create Ticket */}
              <Card id="employee-support-ticket-form" className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Create New Support Ticket</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Category</Label>
                        <Select value={category} onValueChange={setCategory}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hardware">Hardware Issue</SelectItem>
                            <SelectItem value="software">Software/Application</SelectItem>
                            <SelectItem value="network">Network/Connectivity</SelectItem>
                            <SelectItem value="email">Email & Communication</SelectItem>
                            <SelectItem value="access">Access & Permissions</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label>Priority</Label>
                        <Select value={priority} onValueChange={setPriority}>
                          <SelectTrigger className="mt-1">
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
                    </div>

                    <div>
                      <Label>Subject</Label>
                      <Input
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Brief description of the issue"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide detailed information about your issue..."
                        className="mt-1 min-h-[120px]"
                      />
                    </div>

                    <Button onClick={() => void handleSubmit()} className="w-full bg-blue-600 hover:bg-blue-700">
                      <Plus className="mr-2 h-5 w-5" />
                      Submit Ticket
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Help & Resources */}
              <Card>
                <CardHeader>
                  <CardTitle>Help & Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <h4 className="mb-1 text-sm">IT Support Hours</h4>
                      <p className="text-sm text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <h4 className="mb-1 text-sm">Emergency Hotline</h4>
                      <p className="text-sm text-gray-600">+1 (800) 123-4567</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <h4 className="mb-1 text-sm">Email Support</h4>
                      <p className="text-sm text-gray-600">itsupport@rudrants.com</p>
                    </div>
                    <Button variant="outline" className="w-full" onClick={() => setKnowledgeBaseOpen(true)}>
                      View Knowledge Base
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* My Tickets */}
            <Card>
              <CardHeader>
                <CardTitle>My Support Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Ticket ID</th>
                        <th className="text-left py-3 px-4">Subject</th>
                        <th className="text-left py-3 px-4">Category</th>
                        <th className="text-center py-3 px-4">Priority</th>
                        <th className="text-center py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Created On</th>
                        <th className="text-center py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tickets.map((ticket) => (
                        <tr key={ticket.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{ticket.id}</td>
                          <td className="py-3 px-4">{ticket.subject}</td>
                          <td className="py-3 px-4">{ticket.category}</td>
                          <td className="py-3 px-4 text-center">
                            <Badge variant={
                              ticket.priority === 'High' ? 'destructive' :
                              ticket.priority === 'Medium' ? 'default' :
                              'secondary'
                            }>
                              {ticket.priority}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <Badge variant={
                              ticket.status === 'Resolved' || ticket.status === 'Closed' ? 'default' :
                              ticket.status === 'In Progress' ? 'secondary' :
                              'destructive'
                            } className={ticket.status === 'Resolved' || ticket.status === 'Closed' ? 'bg-green-600' : ''}>
                              {ticket.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4">{new Date(ticket.createdOn).toLocaleDateString()}</td>
                          <td className="py-3 px-4 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedTicket(ticket)}
                              aria-label={`View ticket ${ticket.id}`}
                            >
                              <MessageSquare className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <Dialog open={selectedTicket !== null} onOpenChange={(open) => {
          if (!open) setSelectedTicket(null);
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedTicket?.id}: {selectedTicket?.subject}</DialogTitle>
              <DialogDescription>Ticket details are saved in this browser demo; no IT service desk is connected.</DialogDescription>
            </DialogHeader>
            {selectedTicket && (
              <div className="space-y-4">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div><dt className="text-sm text-gray-500">Category</dt><dd className="font-medium">{selectedTicket.category}</dd></div>
                  <div><dt className="text-sm text-gray-500">Priority</dt><dd className="font-medium">{selectedTicket.priority}</dd></div>
                  <div><dt className="text-sm text-gray-500">Status</dt><dd className="font-medium">{selectedTicket.status}</dd></div>
                  <div><dt className="text-sm text-gray-500">Assigned to</dt><dd className="font-medium">{selectedTicket.assignedTo}</dd></div>
                  <div><dt className="text-sm text-gray-500">Created on</dt><dd className="font-medium">{selectedTicket.createdOn}</dd></div>
                </dl>
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Description</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-gray-800">{selectedTicket.description ?? selectedTicket.subject}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={knowledgeBaseOpen} onOpenChange={setKnowledgeBaseOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>IT knowledge base</DialogTitle>
              <DialogDescription>Quick troubleshooting steps for common demo support requests.</DialogDescription>
            </DialogHeader>
            <div className="max-h-[55vh] space-y-4 overflow-y-auto">
              <section className="rounded-lg border p-4">
                <h3 className="font-medium">VPN and network access</h3>
                <p className="mt-1 text-sm text-gray-600">Check your internet connection, reconnect to the approved VPN profile, and include the displayed error and time in a Network ticket.</p>
              </section>
              <section className="rounded-lg border p-4">
                <h3 className="font-medium">Account permissions</h3>
                <p className="mt-1 text-sm text-gray-600">Include the application name, the access level you need, and your manager&apos;s approval reference in an Access ticket.</p>
              </section>
              <section className="rounded-lg border p-4">
                <h3 className="font-medium">Hardware issues</h3>
                <p className="mt-1 text-sm text-gray-600">Note the device type, asset tag, symptoms, and troubleshooting already attempted when submitting a Hardware ticket.</p>
              </section>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
