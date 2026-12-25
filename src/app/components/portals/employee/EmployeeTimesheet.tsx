import { useState } from 'react';
import { ArrowLeft, Clock, Plus, Save, Calendar as CalendarIcon, Download, Upload } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Calendar } from '../../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/popover';
import { toast } from 'sonner@2.0.3';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { notifyDemoAction } from '../portalDemo';

interface EmployeeTimesheetProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTimesheet({ onNavigate, userRole = 'employee' }: EmployeeTimesheetProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [entries, setEntries] = useState([
    { id: 1, project: 'Cloud Migration', task: 'API Development', hours: 8, date: '2024-12-09', status: 'Approved' },
    { id: 2, project: 'Mobile App', task: 'UI Design', hours: 6, date: '2024-12-09', status: 'Approved' },
    { id: 3, project: 'Cloud Migration', task: 'Testing', hours: 7, date: '2024-12-10', status: 'Pending' },
    { id: 4, project: 'Data Analytics', task: 'Dashboard Development', hours: 8, date: '2024-12-11', status: 'Pending' },
    { id: 5, project: 'Mobile App', task: 'API Integration', hours: 6.5, date: '2024-12-12', status: 'Pending' },
  ]);

  const [newEntry, setNewEntry] = useState({
    project: '',
    task: '',
    hours: '',
  });

  const weeklyHours = [
    { day: 'Mon', date: 'Dec 9', hours: 8 },
    { day: 'Tue', date: 'Dec 10', hours: 7 },
    { day: 'Wed', date: 'Dec 11', hours: 8 },
    { day: 'Thu', date: 'Dec 12', hours: 6.5 },
    { day: 'Fri', date: 'Dec 13', hours: 0 },
  ];

  const handleAddEntry = () => {
    if (!newEntry.project || !newEntry.task || !newEntry.hours) {
      toast.error('Please fill in all fields');
      return;
    }

    const hours = Number(newEntry.hours);
    if (!Number.isFinite(hours) || hours <= 0 || hours > 24) {
      toast.error('Hours must be a number greater than 0 and no more than 24');
      return;
    }

    const date = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
    setEntries((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((entry) => entry.id)) + 1,
        ...newEntry,
        hours,
        date,
        status: 'Pending',
      },
    ]);

    setNewEntry({ project: '', task: '', hours: '' });
    toast.info('Demo only: entry added to this page session. It was not submitted or saved.');
  };

  const handleSubmitTimesheet = () => {
    const pendingCount = entries.filter((entry) => entry.status === 'Pending').length;
    if (pendingCount === 0) {
      toast.info('There are no pending entries to submit.');
      return;
    }

    setEntries((current) => current.map((entry) => (
      entry.status === 'Pending' ? { ...entry, status: 'Submitted (Demo)' } : entry
    )));
    toast.info(`Demo only: ${pendingCount} entries marked submitted in this page session. Nothing was sent or saved.`);
  };

  const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
  const weekTotal = weeklyHours.reduce((sum, day) => sum + day.hours, 0);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-timesheet" userRole={userRole} />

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
              <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Timesheet export')}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Timesheet import')}>
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" size="sm" onClick={handleSubmitTimesheet}>
                <Save className="h-4 w-4 mr-2" />
                Submit Timesheet
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">My Timesheet</h1>
              <p className="text-gray-600">Track and submit your daily work hours</p>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">This Week</p>
                      <p className="text-2xl">{weekTotal}h</p>
                    </div>
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Hours</p>
                      <p className="text-2xl">{totalHours}h</p>
                    </div>
                    <Clock className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Pending</p>
                      <p className="text-2xl">{entries.filter(e => e.status === 'Pending').length}</p>
                    </div>
                    <CalendarIcon className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Approved</p>
                      <p className="text-2xl">{entries.filter(e => e.status === 'Approved').length}</p>
                    </div>
                    <CalendarIcon className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="weekly" className="space-y-6">
              <TabsList>
                <TabsTrigger value="weekly">Weekly View</TabsTrigger>
                <TabsTrigger value="daily">Daily Entry</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              <TabsContent value="weekly" className="space-y-6">
                {/* Weekly Grid */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Week 50: Dec 9 - Dec 13, 2024</CardTitle>
                      <Badge variant="secondary">In Progress</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Project</th>
                            {weeklyHours.map((day, index) => (
                              <th key={index} className="text-center py-3 px-4">
                                <div>{day.day}</div>
                                <div className="text-xs text-gray-500">{day.date}</div>
                              </th>
                            ))}
                            <th className="text-right py-3 px-4">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">Cloud Migration</td>
                            <td className="py-3 px-4 text-center">8</td>
                            <td className="py-3 px-4 text-center">7</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-right">15h</td>
                          </tr>
                          <tr className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">Mobile App Development</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">6.5</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-right">6.5h</td>
                          </tr>
                          <tr className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">Data Analytics Platform</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">8</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-center">-</td>
                            <td className="py-3 px-4 text-right">8h</td>
                          </tr>
                          <tr className="bg-blue-50">
                            <td className="py-3 px-4">Daily Total</td>
                            {weeklyHours.map((day, index) => (
                              <td key={index} className="py-3 px-4 text-center">{day.hours || '-'}</td>
                            ))}
                            <td className="py-3 px-4 text-right">{weekTotal}h</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="daily" className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Add New Entry */}
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Add Time Entry</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label>Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start mt-1">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {selectedDate.toLocaleDateString()}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={(date) => date && setSelectedDate(date)}
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        <div>
                          <Label>Project</Label>
                          <Select value={newEntry.project} onValueChange={(value) => setNewEntry({ ...newEntry, project: value })}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select project" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Cloud Migration">Cloud Migration</SelectItem>
                              <SelectItem value="Mobile App">Mobile App Development</SelectItem>
                              <SelectItem value="Data Analytics">Data Analytics Platform</SelectItem>
                              <SelectItem value="Internal">Internal Project</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>Task Description</Label>
                          <Input
                            value={newEntry.task}
                            onChange={(e) => setNewEntry({ ...newEntry, task: e.target.value })}
                            placeholder="Describe what you worked on"
                            className="mt-1"
                          />
                        </div>

                        <div>
                          <Label>Hours</Label>
                          <Input
                            type="number"
                            min="0.25"
                            max="24"
                            step="0.5"
                            value={newEntry.hours}
                            onChange={(e) => setNewEntry({ ...newEntry, hours: e.target.value })}
                            placeholder="8.0"
                            className="mt-1"
                          />
                        </div>

                        <Button onClick={handleAddEntry} className="w-full bg-blue-600 hover:bg-blue-700">
                          <Plus className="mr-2 h-5 w-5" />
                          Add Entry
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Today's Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <Clock className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                        <div className="mb-2">Total Hours</div>
                        <p className="text-blue-600 text-2xl">{weekTotal} hours</p>
                      </div>
                      <div className="mt-6 pt-6 border-t space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Expected</span>
                          <span>40 hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Logged</span>
                          <span className="text-blue-600">{weekTotal} hours</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t">
                          <span>Remaining</span>
                          <span className="text-orange-600">{40 - weekTotal} hours</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="history">
                {/* Recent Entries */}
                <Card>
                  <CardHeader>
                    <CardTitle>Timesheet History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Date</th>
                            <th className="text-left py-3 px-4">Project</th>
                            <th className="text-left py-3 px-4">Task</th>
                            <th className="text-right py-3 px-4">Hours</th>
                            <th className="text-center py-3 px-4">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {entries.map((entry) => (
                            <tr key={entry.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4">{new Date(entry.date).toLocaleDateString()}</td>
                              <td className="py-3 px-4">{entry.project}</td>
                              <td className="py-3 px-4">{entry.task}</td>
                              <td className="py-3 px-4 text-right">{entry.hours}h</td>
                              <td className="py-3 px-4 text-center">
                                <Badge variant={entry.status === 'Approved' ? 'default' : 'secondary'}>
                                  {entry.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}