import { useState } from 'react';
import { ArrowLeft, Download, Eye, DollarSign, Calendar, AlertCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { downloadDemoCsv } from '../portalDemo';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { BrandLogo } from '../../BrandLogo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { clientInvoiceSeed, clientSupportTicketSeed, type ClientInvoice, type ClientSupportTicket } from '../../../services/mocks/clientSeedData';
import { toast } from 'sonner@2.0.3';

interface ClientInvoicesProps {
  onNavigate: (page: string) => void;
}

export function ClientInvoices({ onNavigate }: ClientInvoicesProps) {
  const { records: invoices, updateRecords: updateInvoices } = usePortalCollection<ClientInvoice>('client', 'invoices', clientInvoiceSeed);
  const { records: supportTickets, updateRecords: updateSupportTickets, isLoading: supportLoading } = usePortalCollection<ClientSupportTicket>('client', 'support-tickets', clientSupportTicketSeed);
  const [selectedInvoice, setSelectedInvoice] = useState<ClientInvoice | null>(null);
  const [invoiceToPay, setInvoiceToPay] = useState<ClientInvoice | null>(null);
  const [invoiceToDispute, setInvoiceToDispute] = useState<ClientInvoice | null>(null);
  const [disputeReason, setDisputeReason] = useState('');

  const downloadInvoice = (invoice: ClientInvoice) => {
    downloadDemoCsv(
      `${invoice.id.toLowerCase()}-sample.csv`,
      ['Invoice', 'Project', 'Description', 'Amount', 'Status'],
      [
        ...invoice.items.map((item) => [invoice.id, invoice.project, item.description, item.amount, invoice.status]),
        [invoice.id, invoice.project, 'Total', invoice.amount, invoice.status],
      ],
    );
  };

  const handleDemoPayment = async () => {
    if (!invoiceToPay) return;
    const invoiceId = invoiceToPay.id;
    const saved = await updateInvoices((current) => current.map((invoice) => (
      invoice.id === invoiceId && invoice.status !== 'Paid'
        ? { ...invoice, status: 'Paid', paidDate: new Date().toISOString().slice(0, 10), paymentReference: `DEMO-${Date.now()}` }
        : invoice
    )));
    if (saved) {
      toast.success(`${invoiceId} marked paid in this browser demo. No real payment was taken.`);
      setInvoiceToPay(null);
    }
  };

  const handleInvoiceDispute = async () => {
    if (!invoiceToDispute || !disputeReason.trim()) {
      toast.error('Describe why you are disputing this invoice.');
      return;
    }
    const invoice = invoiceToDispute;
    const createdDate = new Date().toISOString().slice(0, 10);
    try {
      const saved = await updateSupportTickets((current) => [{
        id: `TKT-${Math.max(458, ...current.map((ticket) => Number(ticket.id.replace('TKT-', '')))) + 1}`,
        subject: `Invoice dispute: ${invoice.id}`,
        category: 'Billing',
        priority: 'Medium',
        status: 'Open',
        createdDate,
        lastUpdate: createdDate,
        assignedTo: 'Unassigned',
        messages: 1,
        description: `Invoice ${invoice.id} for $${invoice.amount.toLocaleString()}: ${disputeReason.trim()}`,
        updates: ['Billing dispute created from the invoice workspace.'],
      }, ...current]);
      if (saved) {
        toast.success('Billing dispute saved as a local support ticket. No payment system was contacted.');
        setInvoiceToDispute(null);
        setDisputeReason('');
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save the billing dispute.');
    }
  };

  const summary = {
    totalPaid: invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0),
    totalPending: invoices.filter(i => i.status === 'Pending').reduce((sum, i) => sum + i.amount, 0),
    totalOverdue: invoices.filter(i => i.status === 'Overdue').reduce((sum, i) => sum + i.amount, 0),
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge variant="default" className="bg-green-600">Paid</Badge>;
      case 'Pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'Overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <>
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
        <h1 className="mb-8">Invoices & Billing</h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Paid</p>
                  <p className="mt-1 text-green-600">${summary.totalPaid.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending Payment</p>
                  <p className="mt-1 text-orange-600">${summary.totalPending.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Overdue</p>
                  <p className="mt-1 text-red-600">${summary.totalOverdue.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoices List */}
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Invoices</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="paid">Paid</TabsTrigger>
            <TabsTrigger value="overdue">Overdue</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {invoices.map((invoice) => (
              <Card key={invoice.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3>{invoice.id}</h3>
                        {getStatusBadge(invoice.status)}
                      </div>
                      <p className="text-gray-600">{invoice.project}</p>
                    </div>
                    <div className="text-right">
                      <p>${invoice.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Due: {new Date(invoice.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <h4 className="mb-3">Invoice Items</h4>
                    <div className="space-y-2">
                      {invoice.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.description}</span>
                          <span>${item.amount.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      Issued: {new Date(invoice.issueDate).toLocaleDateString()}
                      {invoice.paidDate && (
                        <span className="ml-4">
                          | Paid: {new Date(invoice.paidDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => setSelectedInvoice(invoice)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => downloadInvoice(invoice)}>
                        <Download className="h-4 w-4 mr-2" />
                        Download CSV
                      </Button>
                      {invoice.status !== 'Paid' && (
                        <>
                          <Button size="sm" variant="outline" onClick={() => setInvoiceToDispute(invoice)}>
                            <AlertCircle className="mr-2 h-4 w-4" />Dispute
                          </Button>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => setInvoiceToPay(invoice)}>
                            Pay Now
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="pending">
            {invoices.filter(i => i.status === 'Pending').map((invoice) => (
              <Card key={invoice.id} className="mb-4">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="mb-1">{invoice.id}</h3>
                      <p className="text-gray-600">{invoice.project}</p>
                    </div>
                    <div className="text-right">
                      <p>${invoice.amount.toLocaleString()}</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={() => downloadInvoice(invoice)}>
                        <Download className="mr-2 h-4 w-4" /> Download CSV
                      </Button>
                      <Button size="sm" className="mt-2 bg-blue-600 hover:bg-blue-700" onClick={() => setInvoiceToPay(invoice)}>
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="paid">
            {invoices.filter(i => i.status === 'Paid').map((invoice) => (
              <Card key={invoice.id} className="mb-4">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="mb-1">{invoice.id}</h3>
                      <p className="text-gray-600">{invoice.project}</p>
                    </div>
                    <div className="text-right">
                      <p>${invoice.amount.toLocaleString()}</p>
                      <Badge variant="default" className="mt-2 bg-green-600">Paid</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="overdue">
            {invoices.filter(i => i.status === 'Overdue').map((invoice) => (
              <Card key={invoice.id} className="mb-4 border-red-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="mb-1">{invoice.id}</h3>
                      <p className="text-gray-600">{invoice.project}</p>
                      <p className="text-sm text-red-600 mt-1">
                        Overdue since {new Date(invoice.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-red-600">${invoice.amount.toLocaleString()}</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={() => downloadInvoice(invoice)}>
                        <Download className="mr-2 h-4 w-4" /> Download CSV
                      </Button>
                      <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-700" onClick={() => setInvoiceToPay(invoice)}>
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
    <Dialog open={selectedInvoice !== null} onOpenChange={(open) => { if (!open) setSelectedInvoice(null); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invoice preview · {selectedInvoice?.id}</DialogTitle>
          <DialogDescription>Invoice details from this account&apos;s browser-local demo records.</DialogDescription>
        </DialogHeader>
        {selectedInvoice && (
          <div className="space-y-4">
            <div className="grid gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-2">
              <p><span className="text-gray-500">Project:</span> {selectedInvoice.project}</p>
              <p><span className="text-gray-500">Status:</span> {selectedInvoice.status}</p>
              <p><span className="text-gray-500">Issued:</span> {new Date(selectedInvoice.issueDate).toLocaleDateString()}</p>
              <p><span className="text-gray-500">Due:</span> {new Date(selectedInvoice.dueDate).toLocaleDateString()}</p>
              {selectedInvoice.paymentReference && <p><span className="text-gray-500">Demo payment reference:</span> {selectedInvoice.paymentReference}</p>}
            </div>
            <div className="space-y-2">
              {selectedInvoice.items.map((item) => (
                <div key={item.description} className="flex justify-between gap-4 border-b pb-2 text-sm">
                  <span>{item.description}</span>
                  <span>${item.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between pt-1 font-semibold">
                <span>Total</span>
                <span>${selectedInvoice.amount.toLocaleString()}</span>
              </div>
            </div>
            <Button className="w-full" variant="outline" onClick={() => downloadInvoice(selectedInvoice)}>
              <Download className="mr-2 h-4 w-4" /> Download sample CSV
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
    <Dialog open={Boolean(invoiceToPay)} onOpenChange={(open) => { if (!open) setInvoiceToPay(null); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirm demo payment</DialogTitle>
          <DialogDescription>
            This updates the invoice in this browser only. No real payment method is used and no charge is made.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="font-medium">{invoiceToPay?.id} · {invoiceToPay?.project}</p>
          <p className="mt-1 text-2xl">${invoiceToPay?.amount.toLocaleString()}</p>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setInvoiceToPay(null)}>Cancel</Button>
          <Button onClick={() => void handleDemoPayment()}>Confirm demo payment</Button>
        </div>
      </DialogContent>
    </Dialog>
    <Dialog open={invoiceToDispute !== null} onOpenChange={(open) => { if (!open) { setInvoiceToDispute(null); setDisputeReason(''); } }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dispute invoice</DialogTitle>
          <DialogDescription>This creates a billing support ticket in browser-local demo data. No payment is reversed and no billing team is contacted.</DialogDescription>
        </DialogHeader>
        <div className="rounded-lg bg-amber-50 p-4">
          <p className="font-medium">{invoiceToDispute?.id} · {invoiceToDispute?.project}</p>
          <p className="mt-1 text-lg font-semibold">${invoiceToDispute?.amount.toLocaleString()}</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="invoice-dispute-reason">Reason for dispute</Label>
          <Textarea id="invoice-dispute-reason" value={disputeReason} onChange={(event) => setDisputeReason(event.target.value)} rows={4} placeholder="Describe the line item or amount you would like reviewed." />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => { setInvoiceToDispute(null); setDisputeReason(''); }}>Cancel</Button>
          <Button onClick={() => void handleInvoiceDispute()} disabled={supportLoading}>Create billing ticket</Button>
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}
