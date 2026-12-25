import { ArrowLeft, Download, Eye, DollarSign, Calendar } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { notifyDemoAction } from '../portalDemo';

interface ClientInvoicesProps {
  onNavigate: (page: string) => void;
}

export function ClientInvoices({ onNavigate }: ClientInvoicesProps) {
  const invoices = [
    {
      id: 'INV-2025-001',
      project: 'Cloud Migration',
      amount: 15000,
      issueDate: '2025-11-01',
      dueDate: '2025-11-15',
      paidDate: '2025-11-10',
      status: 'Paid',
      items: [
        { description: 'Development Hours (80 hrs)', amount: 12000 },
        { description: 'Infrastructure Setup', amount: 2000 },
        { description: 'Documentation', amount: 1000 },
      ],
    },
    {
      id: 'INV-2025-002',
      project: 'Mobile App Development',
      amount: 22500,
      issueDate: '2025-11-15',
      dueDate: '2025-11-30',
      paidDate: null,
      status: 'Pending',
      items: [
        { description: 'Design Phase Completion', amount: 10000 },
        { description: 'Backend Development (Phase 1)', amount: 12500 },
      ],
    },
    {
      id: 'INV-2025-003',
      project: 'Data Analytics Platform',
      amount: 18000,
      issueDate: '2025-10-30',
      dueDate: '2025-11-14',
      paidDate: null,
      status: 'Overdue',
      items: [
        { description: 'Development Hours (120 hrs)', amount: 15000 },
        { description: 'Testing & QA', amount: 3000 },
      ],
    },
    {
      id: 'INV-2025-004',
      project: 'Cloud Migration',
      amount: 20000,
      issueDate: '2025-10-01',
      dueDate: '2025-10-15',
      paidDate: '2025-10-14',
      status: 'Paid',
      items: [
        { description: 'Development Hours (100 hrs)', amount: 15000 },
        { description: 'Cloud Resources', amount: 3000 },
        { description: 'Support & Maintenance', amount: 2000 },
      ],
    },
  ];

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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button variant="ghost" onClick={() => onNavigate('client-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>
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
                      <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Invoice preview')}>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Invoice download')}>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      {invoice.status !== 'Paid' && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Online payment')}>
                          Pay Now
                        </Button>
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
                      <Button size="sm" className="mt-2 bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Online payment')}>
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
                      <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-700" onClick={() => notifyDemoAction('Online payment')}>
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
  );
}
