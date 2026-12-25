import { useEffect, useState } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, Download } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Calendar } from '../../ui/calendar';
import { Progress } from '../../ui/progress';
import { toast } from 'sonner@2.0.3';
import { downloadDemoCsv } from '../portalDemo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { getPortalRecord, savePortalRecord } from '../../../services/modules/portalDataService';
import { employeeAttendanceSeed } from '../../../services/mocks/employeeSeedData';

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
  const { records: attendanceRecords, updateRecords: updateAttendanceRecords } = usePortalCollection('employee', 'attendance', employeeAttendanceSeed);

  useEffect(() => {
    let active = true;
    getPortalRecord<{ date: string; checkIn: string; checkOut: string; status: string; hours: string }>('employee', 'attendance-today')
      .then((response) => {
        if (!active) return;
        if (!response.success) {
          toast.error(response.message);
          return;
        }
        if (response.data?.date === new Date().toISOString().slice(0, 10)) {
          const { date: _date, ...today } = response.data;
          setTodayAttendance(today);
        }
      })
      .catch((error) => toast.error(error instanceof Error ? error.message : 'Unable to load today\'s attendance.'));
    return () => { active = false; };
  }, []);

  const handleCheckOut = async () => {
    if (todayAttendance.checkOut !== '-') {
      toast.info('A demo checkout is already recorded for today.');
      return;
    }

    const now = new Date();
    const checkOut = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const [clock, period] = todayAttendance.checkIn.split(' ');
    const [checkInHour, checkInMinute] = clock.split(':').map(Number);
    const checkInTime = new Date(now);
    checkInTime.setHours((checkInHour % 12) + (period === 'PM' ? 12 : 0), checkInMinute, 0, 0);
    const nextAttendance = {
      ...todayAttendance,
      checkOut,
      hours: Math.max(0, (now.getTime() - checkInTime.getTime()) / 3_600_000).toFixed(1),
    };
    const response = await savePortalRecord('employee', 'attendance-today', {
      date: new Date().toISOString().slice(0, 10),
      ...nextAttendance,
    });
    if (!response.success) {
      toast.error(response.message);
      return;
    }

    const date = new Date().toISOString().slice(0, 10);
    const savedHistory = await updateAttendanceRecords((current) => [
      { id: Math.max(0, ...current.map((record) => record.id)) + 1, date, ...nextAttendance, hours: Number(nextAttendance.hours) },
      ...current.filter((record) => record.date !== date),
    ]);
    if (!savedHistory) return;
    setTodayAttendance(nextAttendance);
    toast.success('Check-out saved in this browser.');
  };

  const monthlyStats = {
    present: 18,
    absent: 0,
    halfDay: 1,
    late: 2,
    totalDays: 21,
  };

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
              <Button variant="outline" size="sm" onClick={() => downloadDemoCsv(
                'employee-attendance-report.csv',
                ['Date', 'Check In', 'Check Out', 'Hours', 'Status'],
                attendanceRecords.map((record) => [record.date, record.checkIn, record.checkOut, record.hours, record.status]),
              )}>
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
                  <Button className="bg-blue-600 hover:bg-blue-700" disabled={todayAttendance.checkOut !== '-'} onClick={() => void handleCheckOut()}>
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
                  <CardTitle>This Month Summary - December 2026</CardTitle>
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
