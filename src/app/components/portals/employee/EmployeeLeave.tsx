import { useEffect, useState } from 'react';
import { ArrowLeft, Calendar as CalendarIcon, Plus, Download } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Calendar } from '../../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import { Badge } from '../../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Progress } from '../../ui/progress';
import { downloadDemoCsv } from '../portalDemo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { getPortalRecord, savePortalRecord } from '../../../services/modules/portalDataService';
import { employeeLeaveRequestSeed, type EmployeeLeaveRequest } from '../../../services/mocks/employeeSeedData';

interface EmployeeLeaveProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeLeave({ onNavigate, userRole = 'employee' }: EmployeeLeaveProps) {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [leaveType, setLeaveType] = useState('');
  const [reason, setReason] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<EmployeeLeaveRequest | null>(null);

  const { records: leaveRequests, updateRecords: updateLeaveRequests, isLoading } = usePortalCollection('employee', 'leave-requests', employeeLeaveRequestSeed);

  useEffect(() => {
    let active = true;
    getPortalRecord<{ startDate: string; endDate: string; leaveType: string; reason: string }>('employee', 'leave-draft')
      .then((response) => {
        if (!active) return;
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        if (!response.data) return;
        const draft = response.data;
        setStartDate(draft.startDate ? new Date(`${draft.startDate}T00:00:00`) : undefined);
        setEndDate(draft.endDate ? new Date(`${draft.endDate}T00:00:00`) : undefined);
        setLeaveType(draft.leaveType);
        setReason(draft.reason);
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : 'Unable to load the saved leave draft.'));
    return () => { active = false; };
  }, []);

  const leaveBalance = [
    { type: 'Vacation Leave', available: 12, used: 8, total: 20, color: 'bg-blue-500' },
    { type: 'Sick Leave', available: 8, used: 2, total: 10, color: 'bg-green-500' },
    { type: 'Personal Leave', available: 4, used: 1, total: 5, color: 'bg-purple-500' },
    { type: 'Casual Leave', available: 5, used: 2, total: 7, color: 'bg-orange-500' },
  ];

  const toDateString = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  };

  const handleSubmit = async () => {
    if (!startDate || !endDate || !leaveType || !reason) {
      toast.error('Please fill in all fields');
      return;
    }

    if (endDate < startDate) {
      toast.error('End date must be on or after the start date');
      return;
    }

    const dateToUtc = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const days = Math.floor((dateToUtc(endDate) - dateToUtc(startDate)) / 86_400_000) + 1;
    const leaveTypeLabels: Record<string, string> = {
      vacation: 'Vacation',
      sick: 'Sick Leave',
      personal: 'Personal',
      casual: 'Casual Leave',
      emergency: 'Emergency Leave',
      paternity: 'Paternity Leave',
      maternity: 'Maternity Leave',
    };
    const appliedOn = toDateString(new Date());
    const saved = await updateLeaveRequests((current) => [
      {
        id: Math.max(0, ...current.map((request) => request.id)) + 1,
        type: leaveTypeLabels[leaveType],
        startDate: toDateString(startDate),
        endDate: toDateString(endDate),
        days,
        status: 'Pending',
        appliedOn,
      },
      ...current,
    ]);
    if (!saved) return;
    toast.success('Leave request saved in this browser.');
    try {
      const clearDraftResponse = await savePortalRecord('employee', 'leave-draft', null);
      if (!clearDraftResponse.success) toast.error(clearDraftResponse.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to clear the saved draft.');
    }
    setStartDate(undefined);
    setEndDate(undefined);
    setLeaveType('');
    setReason('');
  };

  const handleSaveDraft = async () => {
    const response = await savePortalRecord('employee', 'leave-draft', {
      startDate: startDate ? toDateString(startDate) : '',
      endDate: endDate ? toDateString(endDate) : '',
      leaveType,
      reason,
    });
    if (!response.success) {
      toast.error(response.message);
      return;
    }
    toast.success('Leave draft saved in this browser.');
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-leave" userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => downloadDemoCsv(
                'employee-leave-report.csv',
                ['Leave Type', 'Start Date', 'End Date', 'Days', 'Applied On', 'Status'],
                leaveRequests.map((request) => [request.type, request.startDate, request.endDate, request.days, request.appliedOn, request.status]),
              )}>
                <Download className="h-4 w-4 mr-2" />
                Download Leave Report
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">Leave Management</h1>
              <p className="text-gray-600">Apply for leave and manage your leave balance</p>
            </div>

            {/* Leave Balance Cards */}
            <div className="grid lg:grid-cols-4 gap-6 mb-6">
              {leaveBalance.map((leave, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">{leave.type}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl">{leave.available}</span>
                        <span className="text-sm text-gray-500">/ {leave.total} days</span>
                      </div>
                    </div>
                    <Progress 
                      value={(leave.available / leave.total) * 100} 
                      className="h-2 mb-2"
                    />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>Used: {leave.used}</span>
                      <span>Available: {leave.available}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Request Form */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Apply for Leave</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Leave Type</Label>
                      <Select value={leaveType} onValueChange={setLeaveType}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select leave type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vacation">Vacation Leave</SelectItem>
                          <SelectItem value="sick">Sick Leave</SelectItem>
                          <SelectItem value="personal">Personal Leave</SelectItem>
                          <SelectItem value="casual">Casual Leave</SelectItem>
                          <SelectItem value="emergency">Emergency Leave</SelectItem>
                          <SelectItem value="paternity">Paternity Leave</SelectItem>
                          <SelectItem value="maternity">Maternity Leave</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Start Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start mt-1">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? startDate.toLocaleDateString() : 'Select date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={setStartDate}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <Label>End Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start mt-1">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? endDate.toLocaleDateString() : 'Select date'}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={setEndDate}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    <div>
                      <Label>Reason for Leave</Label>
                      <Textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Please provide a detailed reason for your leave request"
                        className="mt-1 min-h-[100px]"
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button onClick={handleSubmit} className="flex-1 bg-blue-600 hover:bg-blue-700">
                        <Plus className="mr-2 h-5 w-5" />
                        Submit Request
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={() => void handleSaveDraft()}>
                        Save as Draft
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendar Preview */}
              <Card>
                <CardHeader>
                  <CardTitle>Leave Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar mode="single" className="rounded-md border" />
                  <div className="mt-4 space-y-2">
                    <div className="text-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded"></div>
                        <span>Approved</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                        <span>Pending</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded"></div>
                        <span>Rejected</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Leave History */}
            <Card>
              <CardHeader>
                <CardTitle>Leave Request History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Leave Type</th>
                        <th className="text-left py-3 px-4">Start Date</th>
                        <th className="text-left py-3 px-4">End Date</th>
                        <th className="text-center py-3 px-4">Days</th>
                        <th className="text-left py-3 px-4">Applied On</th>
                        <th className="text-center py-3 px-4">Status</th>
                        <th className="text-center py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {isLoading && <tr><td colSpan={7} className="py-3 text-center text-sm text-gray-500">Loading saved leave requests...</td></tr>}
                      {leaveRequests.map((request) => (
                        <tr key={request.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{request.type}</td>
                          <td className="py-3 px-4">{new Date(request.startDate).toLocaleDateString()}</td>
                          <td className="py-3 px-4">{new Date(request.endDate).toLocaleDateString()}</td>
                          <td className="py-3 px-4 text-center">{request.days}</td>
                          <td className="py-3 px-4">{new Date(request.appliedOn).toLocaleDateString()}</td>
                          <td className="py-3 px-4 text-center">
                            <Badge variant={
                              request.status === 'Approved' ? 'default' :
                              request.status === 'Pending' ? 'secondary' :
                              'destructive'
                            }>
                              {request.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedRequest(request)}
                            >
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
        <Dialog open={selectedRequest !== null} onOpenChange={(open) => {
          if (!open) setSelectedRequest(null);
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Leave request details</DialogTitle>
              <DialogDescription>Demo leave requests are stored in this browser and are not submitted to an HR system.</DialogDescription>
            </DialogHeader>
            {selectedRequest && (
              <dl className="grid gap-3 sm:grid-cols-2">
                <div><dt className="text-sm text-gray-500">Leave type</dt><dd className="font-medium">{selectedRequest.type}</dd></div>
                <div><dt className="text-sm text-gray-500">Status</dt><dd className="font-medium">{selectedRequest.status}</dd></div>
                <div><dt className="text-sm text-gray-500">Start date</dt><dd className="font-medium">{selectedRequest.startDate}</dd></div>
                <div><dt className="text-sm text-gray-500">End date</dt><dd className="font-medium">{selectedRequest.endDate}</dd></div>
                <div><dt className="text-sm text-gray-500">Duration</dt><dd className="font-medium">{selectedRequest.days} day(s)</dd></div>
                <div><dt className="text-sm text-gray-500">Applied on</dt><dd className="font-medium">{selectedRequest.appliedOn}</dd></div>
              </dl>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}