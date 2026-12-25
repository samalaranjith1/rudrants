import { useRef, useState } from 'react';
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
import { downloadDemoCsv } from '../portalDemo';
import { usePortalCollection } from '../../../hooks/usePortalCollection';
import { employeeTimesheetSeed, type TimesheetEntry } from '../../../services/mocks/employeeSeedData';

function parseCsv(content: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = '';
  let quoted = false;

  for (let index = 0; index < content.length; index += 1) {
    const character = content[index];
    if (character === '"' && quoted && content[index + 1] === '"') {
      value += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === ',' && !quoted) {
      row.push(value);
      value = '';
    } else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && content[index + 1] === '\n') index += 1;
      row.push(value);
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      value = '';
    } else {
      value += character;
    }
  }
  row.push(value);
  if (row.some((cell) => cell.length > 0)) rows.push(row);
  return rows;
}

interface EmployeeTimesheetProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeTimesheet({ onNavigate, userRole = 'employee' }: EmployeeTimesheetProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const importInputRef = useRef<HTMLInputElement>(null);
  const { records: entries, updateRecords: updateEntries } = usePortalCollection<TimesheetEntry>('employee', 'timesheets', employeeTimesheetSeed);

  const [newEntry, setNewEntry] = useState({
    project: '',
    task: '',
    hours: '',
  });

  const weeklyHours = [
    { day: 'Mon', date: 'Dec 21', hours: 8 },
    { day: 'Tue', date: 'Dec 22', hours: 8 },
    { day: 'Wed', date: 'Dec 23', hours: 8 },
    { day: 'Thu', date: 'Dec 24', hours: 8.5 },
    { day: 'Fri', date: 'Dec 25', hours: 0 },
  ];

  const handleAddEntry = async () => {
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
    const saved = await updateEntries((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((entry) => entry.id)) + 1,
        ...newEntry,
        hours,
        date,
        status: 'Pending',
      },
    ]);
    if (!saved) return;

    setNewEntry({ project: '', task: '', hours: '' });
    toast.success('Time entry saved in this browser.');
  };

  const handleSubmitTimesheet = async () => {
    const pendingCount = entries.filter((entry) => entry.status === 'Pending').length;
    if (pendingCount === 0) {
      toast.info('There are no pending entries to submit.');
      return;
    }

    const saved = await updateEntries((current) => current.map((entry) => (
      entry.status === 'Pending' ? { ...entry, status: 'Submitted' } : entry
    )));
    if (saved) toast.success(`${pendingCount} time entries submitted in this browser.`);
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const rows = parseCsv(await file.text());
      const expectedHeaders = ['Project', 'Task', 'Hours', 'Date', 'Status'];
      if (rows[0]?.join('|') !== expectedHeaders.join('|')) {
        toast.error('Choose a timesheet CSV exported from this portal.');
        return;
      }
      const imported = rows.slice(1).map((row, index): TimesheetEntry | null => {
        const hours = Number(row[2]);
        const status = row[4];
        if (!row[0]?.trim() || !row[1]?.trim() || !Number.isFinite(hours) || hours <= 0 || hours > 24
          || !/^\d{4}-\d{2}-\d{2}$/.test(row[3] ?? '')
          || !['Pending', 'Submitted', 'Approved'].includes(status ?? '')) {
          return null;
        }
        return { id: Date.now() + index, project: row[0], task: row[1], hours, date: row[3], status: status as TimesheetEntry['status'] };
      });
      if (imported.some((entry) => entry === null)) {
        toast.error('The CSV contains an invalid timesheet row. No rows were imported.');
        return;
      }
      const importedEntries = imported.filter((entry): entry is TimesheetEntry => entry !== null);
      const saved = await updateEntries((current) => [...importedEntries, ...current]);
      if (saved) toast.success(`${importedEntries.length} time entries imported and saved in this browser.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to import this timesheet file.');
    }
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
              <Button variant="outline" size="sm" onClick={() => downloadDemoCsv(
                'employee-timesheet.csv',
                ['Project', 'Task', 'Hours', 'Date', 'Status'],
                entries.map((entry) => [entry.project, entry.task, entry.hours, entry.date, entry.status]),
              )}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <input ref={importInputRef} type="file" accept=".csv,text/csv" className="sr-only" onChange={(event) => void handleImport(event)} />
              <Button variant="outline" size="sm" onClick={() => importInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700" size="sm" onClick={() => void handleSubmitTimesheet()}>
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
                      <CardTitle>Week 52: Dec 21 - Dec 27, 2026</CardTitle>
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

                        <Button onClick={() => void handleAddEntry()} className="w-full bg-blue-600 hover:bg-blue-700">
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