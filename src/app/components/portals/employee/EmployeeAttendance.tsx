import { useState } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, Download } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Calendar } from '../../ui/calendar';
import { Progress } from '../../ui/progress';
import { toast } from 'sonner@2.0.3';
import { notifyDemoAction } from '../portalDemo';

interface EmployeeAttendanceProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeAttendance({ onNavigate, userRole = 'employee' }: EmployeeAttendanceProps) {
  const [todayAttendance, setTodayAttendance] = useState({
    checkIn: '09:15 AM',
    checkOut: '-',
    status: 'Present',
    hours: '6.5',
  });

  const handleCheckOut = () => {
    if (todayAttendance.checkOut !== '-') {
      toast.info('A demo checkout is already recorded for today.');
      return;
    }

    setTodayAttendance((current) => ({
      ...current,
      checkOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));
    toast.info('Demo only: checkout updated for this page session. It was not saved.');
  };

  const monthlyStats = {
    present: 18,
    absent: 0,
    halfDay: 1,
    late: 2,
    totalDays: 21,
  };

  const attendanceRecords = [
    { id: 1, date: '2024-12-13', checkIn: '09:05 AM', checkOut: '06:15 PM', hours: 9, status: 'Present' },
    { id: 2, date: '2024-12-12', checkIn: '09:20 AM', checkOut: '06:10 PM', hours: 8.5, status: 'Present' },
    { id: 3, date: '2024-12-11', checkIn: '09:00 AM', checkOut: '06:05 PM', hours: 9, status: 'Present' },
    { id: 4, date: '2024-12-10', checkIn: '09:30 AM', checkOut: '02:00 PM', hours: 4.5, status: 'Half Day' },
    { id: 5, date: '2024-12-09', checkIn: '09:15 AM', checkOut: '06:20 PM', hours: 9, status: 'Present' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-attendance" userRole={userRole} />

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
              <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Attendance report download')}>
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">Attendance</h1>
              <p className="text-gray-600">Track your daily attendance and work hours</p>
            </div>

            {/* Today's Attendance */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Today's Attendance - {new Date().toLocaleDateString()}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Check In</p>
                    <p className="text-2xl text-green-600">{todayAttendance.checkIn}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Check Out</p>
                    <p className="text-2xl">{todayAttendance.checkOut}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Hours Worked</p>
                    <p className="text-2xl text-blue-600">{todayAttendance.hours}h</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Status</p>
                    <Badge className="bg-green-600 text-lg px-4 py-1">{todayAttendance.status}</Badge>
                  </div>
                </div>
                <div className="mt-6 flex gap-3 justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleCheckOut}>
                    <Clock className="h-4 w-4 mr-2" />
                    Mark Check Out
                  </Button>
                  <Button variant="outline" onClick={() => onNavigate('employee-regularization')}>
                    Request Regularization
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Monthly Statistics */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>This Month Summary - December 2024</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-5 gap-6 mb-6">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-2">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-2xl mb-1">{monthlyStats.present}</p>
                      <p className="text-sm text-gray-600">Present</p>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-2">
                        <XCircle className="h-8 w-8 text-red-600" />
                      </div>
                      <p className="text-2xl mb-1">{monthlyStats.absent}</p>
                      <p className="text-sm text-gray-600">Absent</p>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-2">
                        <Clock className="h-8 w-8 text-orange-600" />
                      </div>
                      <p className="text-2xl mb-1">{monthlyStats.halfDay}</p>
                      <p className="text-sm text-gray-600">Half Day</p>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-2">
                        <Clock className="h-8 w-8 text-yellow-600" />
                      </div>
                      <p className="text-2xl mb-1">{monthlyStats.late}</p>
                      <p className="text-sm text-gray-600">Late</p>
                    </div>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-2">
                        <CheckCircle className="h-8 w-8 text-blue-600" />
                      </div>
                      <p className="text-2xl mb-1">{monthlyStats.totalDays}</p>
                      <p className="text-sm text-gray-600">Total Days</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Attendance Rate</span>
                        <span>{Math.round((monthlyStats.present / monthlyStats.totalDays) * 100)}%</span>
                      </div>
                      <Progress value={(monthlyStats.present / monthlyStats.totalDays) * 100} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendar */}
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar mode="single" className="rounded-md border" />
                </CardContent>
              </Card>
            </div>

            {/* Attendance History */}
            <Card>
              <CardHeader>
                <CardTitle>Attendance History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Check In</th>
                        <th className="text-left py-3 px-4">Check Out</th>
                        <th className="text-center py-3 px-4">Hours</th>
                        <th className="text-center py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceRecords.map((record) => (
                        <tr key={record.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{new Date(record.date).toLocaleDateString()}</td>
                          <td className="py-3 px-4">{record.checkIn}</td>
                          <td className="py-3 px-4">{record.checkOut}</td>
                          <td className="py-3 px-4 text-center">{record.hours}h</td>
                          <td className="py-3 px-4 text-center">
                            <Badge variant={
                              record.status === 'Present' ? 'default' :
                              record.status === 'Half Day' ? 'secondary' :
                              'destructive'
                            }>
                              {record.status}
                            </Badge>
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
      </div>
    </div>
  );
}
