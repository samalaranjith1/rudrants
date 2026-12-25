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
import { BrandLogo } from '../../BrandLogo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { clientSupportTicketSeed, type ClientSupportTicket } from '../../../services/mocks/clientSeedData';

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
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [newReply, setNewReply] = useState('');
  const { records: tickets, updateRecords: updateTickets, isLoading } = usePortalCollection<ClientSupportTicket>('client', 'support-tickets', clientSupportTicketSeed);
  const selectedTicket = tickets.find((ticket) => ticket.id === selectedTicketId) ?? null;

  const handleCreateTicket = async () => {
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
    const saved = await updateTickets((current) => [
      {
        id: `TKT-${Math.max(458, ...current.map((ticket) => Number(ticket.id.replace('TKT-', '')))) + 1}`,
        subject: newTicket.subject.trim(),
        category: categoryLabels[newTicket.category],
        priority: priorityLabels[newTicket.priority],
        status: 'Open',
        createdDate,
        lastUpdate: createdDate,
        assignedTo: 'Unassigned',
        messages: 1,
        description: newTicket.description.trim(),
        updates: ['Ticket created by your portal account.'],
      },
      ...current,
    ]);
    if (!saved) return;
    toast.success('Support ticket saved in this browser.');
    setNewTicket({ subject: '', priority: '', category: '', description: '' });
    setIsDialogOpen(false);
  };

  const handleReply = async () => {
    const message = newReply.trim();
    if (!selectedTicket || !message) {
      toast.error('Enter a message before adding an update.');
      return;
    }
    const updated = await updateTickets((current) => current.map((ticket) => (
      ticket.id === selectedTicket.id
        ? {
          ...ticket,
          messages: ticket.messages + 1,
          lastUpdate: new Date().toISOString().slice(0, 10),
          updates: [...(ticket.updates ?? []), `You: ${message}`],
        }
        : ticket
    )));
    if (updated) setNewReply('');
  };

  const updateTicketStatus = async (ticket: ClientSupportTicket, action: 'escalate' | 'reopen') => {
    try {
      const lastUpdate = new Date().toISOString().slice(0, 10);
      const statusSaved = await updateTickets((current) => current.map((item) => (
        item.id === ticket.id
          ? {
            ...item,
            status: action === 'reopen' ? 'Open' : item.status === 'Open' ? 'In Progress' : item.status,
            priority: action === 'escalate' ? 'High' : item.priority,
            messages: item.messages + 1,
            lastUpdate,
            updates: [...(item.updates ?? []), action === 'reopen'
              ? 'Client reopened this ticket in the browser demo.'
              : 'Client requested escalation in the browser demo. No support team was notified.'],
          }
          : item
      )));
      if (statusSaved) toast.success(action === 'reopen'
        ? 'Ticket reopened in this browser demo.'
        : 'Escalation request saved in this browser demo.');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to update this ticket.');
    }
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

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button aria-label="New Ticket" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-5 w-5 mr-2" />
                  <span className="hidden sm:inline">New Ticket</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Support Ticket</DialogTitle>
                  <DialogDescription>
                    Create a ticket and track updates in your browser demo workspace.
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
                    <Button type="button" onClick={() => void handleCreateTicket()} className="bg-blue-600 hover:bg-blue-700">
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
          {isLoading && <p className="text-sm text-gray-600" role="status">Loading saved support tickets...</p>}
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="hover:shadow-lg transition-shadow">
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
                  <Button variant="outline" size="sm" onClick={() => setSelectedTicketId(ticket.id)}>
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
          {!isLoading && tickets.length === 0 && (
            <Card><CardContent className="p-8 text-center text-gray-600">No support tickets yet. Create a ticket when you need help.</CardContent></Card>
          )}
        </div>
      </div>
      <Dialog open={Boolean(selectedTicket)} onOpenChange={(open) => { if (!open) setSelectedTicketId(null); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedTicket?.id}: {selectedTicket?.subject}</DialogTitle>
            <DialogDescription>
              {selectedTicket?.status} · {selectedTicket?.priority} priority · Assigned to {selectedTicket?.assignedTo}
            </DialogDescription>
          </DialogHeader>
          <p className="rounded-lg bg-slate-50 p-4 text-sm">{selectedTicket?.description}</p>
          <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border p-4">
            {(selectedTicket?.updates ?? []).map((update, index) => (
              <p key={`${index}-${update}`} className="text-sm">{update}</p>
            ))}
          </div>
          {selectedTicket?.status !== 'Resolved' && (
            <div className="space-y-2">
              <Label htmlFor="client-ticket-reply">Add update</Label>
              <Textarea id="client-ticket-reply" value={newReply} onChange={(event) => setNewReply(event.target.value)} />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => void handleReply()} disabled={isLoading || !newReply.trim()}>Add update</Button>
                <Button variant="outline" onClick={() => selectedTicket && void updateTicketStatus(selectedTicket, 'escalate')} disabled={isLoading}>Request escalation</Button>
              </div>
            </div>
          )}
          {selectedTicket?.status === 'Resolved' && (
            <Button variant="outline" onClick={() => void updateTicketStatus(selectedTicket, 'reopen')} disabled={isLoading}>Reopen ticket</Button>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
