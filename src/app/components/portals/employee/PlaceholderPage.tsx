import { useState } from 'react';
import { ArrowLeft, Check, Download, FileText, Plus, Search, X } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { EmployeeSidebar } from './EmployeeSidebar';
import { downloadDemoCsv } from '../portalDemo';
import { toast } from 'sonner@2.0.3';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { employeeApprovalSeed, type EmployeeApproval } from '../../../services/mocks/employeeSeedData';

interface EmployeePortalRequest {
  id: string;
  title: string;
  details: string;
  status: string;
  createdAt: string;
}

interface PlaceholderPageProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
  currentPage: string;
  title: string;
  description: string;
}

export function PlaceholderPage({ onNavigate, userRole = 'employee', currentPage, title, description }: PlaceholderPageProps) {
  const [requestTitle, setRequestTitle] = useState('');
  const [requestDetails, setRequestDetails] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { records: requests, updateRecords: updateRequests, isLoading: requestsLoading } = usePortalCollection<EmployeePortalRequest>('employee', `${currentPage}:requests`, []);
  const { records: approvals, updateRecords: updateApprovals, isLoading: approvalsLoading } = usePortalCollection<EmployeeApproval>('employee', 'team-approvals', employeeApprovalSeed);
  const teamMembers = [
    { name: 'Sarah Johnson', role: 'Senior Developer', department: 'Engineering', email: 'sarah.johnson@rudrants.com' },
    { name: 'Michael Chen', role: 'Marketing Manager', department: 'Marketing', email: 'michael.chen@rudrants.com' },
    { name: 'Emily Rodriguez', role: 'Sales Executive', department: 'Sales', email: 'emily.rodriguez@rudrants.com' },
  ];
  const adminRows: Record<string, Array<[string, string, string]>> = {
    'admin-employees': [['EMP-204', 'Engineering', 'Active'], ['EMP-205', 'Finance', 'Onboarding']],
    'admin-recruitment': [['REQ-031', 'Senior Product Manager', 'Interviewing'], ['REQ-032', 'QA Engineer', 'Open']],
    'admin-attendance': [['ATT-118', 'Clock-in exception', 'Needs review'], ['ATT-119', 'Timesheet variance', 'Resolved']],
    'admin-payroll': [['PAY-2026-12', 'December payroll', 'Draft preview'], ['PAY-2026-11', 'November payroll', 'Sample only']],
    'admin-performance': [['REV-044', 'Engineering review cycle', 'In progress'], ['REV-045', 'Goal check-in', 'Upcoming']],
    'admin-reports': [['RPT-012', 'Workforce overview', 'Sample report'], ['RPT-013', 'Hiring pipeline', 'Sample report']],
  };
  const actionLabels: Record<string, string> = {
    'employee-regularization': 'Request attendance correction',
    'employee-leave-balance': 'Ask about leave balance',
    'employee-leave-history': 'Request leave-history correction',
    'employee-tax': 'Submit tax declaration',
    'employee-investment': 'Add investment proof',
    'employee-goals': 'Add performance goal',
    'employee-performance': 'Add review note',
    'employee-feedback': 'Send feedback',
    'employee-courses': 'Request course enrollment',
    'employee-certifications': 'Add certification',
    'employee-travel': 'Submit travel or expense request',
    'employee-benefits': 'Ask a benefits question',
    'employee-documents': 'Request a document',
  };
  const isApprovalPage = currentPage === 'employee-approvals';
  const isTeamPage = currentPage === 'employee-team';
  const isAdminPage = currentPage.startsWith('admin-');
  const requestAction = actionLabels[currentPage] ?? `Create ${title.toLowerCase()} request`;

  const handleSubmitRequest = async () => {
    if (!requestTitle.trim() || !requestDetails.trim()) {
      toast.error('Add a title and details before submitting.');
      return;
    }

    const saved = await updateRequests((current) => [
      { id: crypto.randomUUID(), title: requestTitle.trim(), details: requestDetails.trim(), status: 'Submitted', createdAt: new Date().toISOString() },
      ...current,
    ]);
    if (!saved) return;
    setRequestTitle('');
    setRequestDetails('');
    toast.success('Request saved in this browser.');
  };

  const handleApproval = async (id: string, status: 'Approved' | 'Declined') => {
    const saved = await updateApprovals((current) => current.map((approval) => (
      approval.id === id ? { ...approval, status } : approval
    )));
    if (saved) toast.success(`Demo request marked ${status.toLowerCase()} and saved in this browser.`);
  };

  const filteredTeam = teamMembers.filter((member) =>
    `${member.name} ${member.role} ${member.department}`.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  const pageAdminRows = adminRows[currentPage] ?? [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage={currentPage} userRole={userRole} />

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
              <h1 className="mb-2">{title}</h1>
              <p className="text-gray-600">{description}</p>
            </div>

            <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900" role="status">
              Demo workspace: requests and decisions are stored in this browser for this portal account. They are not sent to an HR system.
            </div>

            {isApprovalPage && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Requests awaiting review</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {approvalsLoading ? <p className="text-sm text-gray-600">Loading approval requests…</p> : approvals.map((approval) => (
                    <div key={approval.id} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-medium">{approval.name} <span className="text-sm text-gray-500">· {approval.id}</span></p>
                        <p className="text-sm text-gray-600">{approval.request}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={approval.status === 'Pending' ? 'secondary' : 'default'}>{approval.status}</Badge>
                        {approval.status === 'Pending' && (
                          <>
                            <Button size="sm" onClick={() => handleApproval(approval.id, 'Approved')} aria-label={`Approve ${approval.id}`}>
                              <Check className="mr-1 h-4 w-4" /> Approve
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleApproval(approval.id, 'Declined')} aria-label={`Decline ${approval.id}`}>
                              <X className="mr-1 h-4 w-4" /> Decline
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {isTeamPage && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Team directory</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      aria-label="Search team members"
                      className="pl-9"
                      placeholder="Search by name, role, or department"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    {filteredTeam.map((member) => (
                      <div key={member.name} className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-gray-600">{member.role} · {member.department}</p>
                        </div>
                        <Button asChild variant="outline" size="sm">
                          <a href={`mailto:${member.email}`}>Email {member.name.split(' ')[0]}</a>
                        </Button>
                      </div>
                    ))}
                    {filteredTeam.length === 0 && <p className="py-6 text-center text-sm text-gray-600">No team members match that search.</p>}
                  </div>
                </CardContent>
              </Card>
            )}

            {isAdminPage && (
              <Card className="mb-6">
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle>Sample administration records</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => downloadDemoCsv(
                      `${currentPage}-sample.csv`,
                      ['Reference', 'Area', 'Status'],
                      pageAdminRows,
                    )}
                  >
                    <Download className="mr-2 h-4 w-4" /> Export sample
                  </Button>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-gray-600">These records are examples only; this demo has no connection to employee systems.</p>
                  <div className="space-y-2">
                    {pageAdminRows.map(([reference, area, status]) => (
                      <div key={reference} className="flex flex-col gap-1 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
                        <span className="font-medium">{reference} · {area}</span>
                        <Badge variant="secondary">{status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {!isApprovalPage && !isTeamPage && !isAdminPage && (
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      {requestAction}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="portal-request-title">Title</Label>
                      <Input
                        id="portal-request-title"
                        className="mt-1"
                        placeholder={`Enter a ${title.toLowerCase()} title`}
                        value={requestTitle}
                        onChange={(event) => setRequestTitle(event.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="portal-request-details">Details</Label>
                      <Textarea
                        id="portal-request-details"
                        className="mt-1 min-h-32"
                        placeholder="Add the details needed to review this request."
                        value={requestDetails}
                        onChange={(event) => setRequestDetails(event.target.value)}
                      />
                    </div>
                    <Button className="w-full" onClick={handleSubmitRequest} disabled={requestsLoading}>
                      <Plus className="mr-2 h-4 w-4" /> {requestAction}
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>My requests</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {requestsLoading ? (
                      <p className="text-sm text-gray-600">Loading saved requests…</p>
                    ) : requests.length === 0 ? (
                      <div className="rounded-lg border border-dashed p-8 text-center">
                        <FileText className="mx-auto mb-3 h-8 w-8 text-gray-400" />
                        <p className="font-medium">No requests yet</p>
                        <p className="mt-1 text-sm text-gray-600">Submitted requests will appear here and remain available on your next visit.</p>
                      </div>
                    ) : requests.map((request) => (
                      <div key={request.id} className="rounded-lg border p-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <p className="font-medium">{request.title}</p>
                          <Badge variant="secondary">{request.status}</Badge>
                        </div>
                        <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">{request.details}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
