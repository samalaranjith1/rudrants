export interface EmployeeLeaveRequest {
  id: number;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: string;
  appliedOn: string;
}

export interface EmployeeAttendanceRecord {
  id: number;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: number;
  status: string;
}

export interface TimesheetEntry {
  id: number;
  project: string;
  task: string;
  hours: number;
  date: string;
  status: 'Pending' | 'Submitted' | 'Approved';
}

export interface EmployeeTask {
  id: number;
  title: string;
  project: string;
  priority: string;
  dueDate: string;
  status: string;
  completed: boolean;
}

export interface EmployeeSupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  createdOn: string;
  assignedTo: string;
  description?: string;
}

export interface EmployeeProfileRecord {
  name: string;
  employeeId: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  manager: string;
  reportingTo: string;
  employmentType: string;
  workMode: string;
}

export interface EmployeeEmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

export interface EmployeeApproval {
  id: string;
  name: string;
  request: string;
  status: string;
}

export const employeeApprovalSeed: EmployeeApproval[] = [
  { id: 'APR-104', name: 'Sarah Johnson', request: 'Vacation leave · Dec 29–31', status: 'Pending' },
  { id: 'APR-105', name: 'Michael Chen', request: 'Timesheet correction · Dec 22', status: 'Pending' },
  { id: 'APR-106', name: 'Emily Rodriguez', request: 'Expense claim · $245.00', status: 'Pending' },
];

export const employeeProfileSeed: EmployeeProfileRecord = {
  name: 'John Doe',
  employeeId: 'EMP-12345',
  designation: 'Senior Software Engineer',
  department: 'Technology',
  email: 'john.doe@rudrants.com',
  phone: '+1 (555) 123-4567',
  location: 'New York, USA',
  joinDate: '2020-06-15',
  manager: 'Jane Smith',
  reportingTo: 'Michael Johnson',
  employmentType: 'Full Time',
  workMode: 'Hybrid',
};

export const employeeEmergencyContactSeed: EmployeeEmergencyContact = {
  name: 'Jane Doe',
  relationship: 'Spouse',
  phone: '+1 (555) 987-6543',
  email: 'jane.doe@email.com',
};

export const employeeLeaveRequestSeed: EmployeeLeaveRequest[] = [
  { id: 1, type: 'Vacation', startDate: '2027-01-02', endDate: '2027-01-06', days: 5, status: 'Pending', appliedOn: '2026-12-18' },
  { id: 2, type: 'Sick Leave', startDate: '2025-11-10', endDate: '2025-11-11', days: 2, status: 'Approved', appliedOn: '2025-11-05' },
  { id: 3, type: 'Personal', startDate: '2025-10-15', endDate: '2025-10-15', days: 1, status: 'Approved', appliedOn: '2025-10-10' },
  { id: 4, type: 'Casual Leave', startDate: '2025-09-22', endDate: '2025-09-23', days: 2, status: 'Approved', appliedOn: '2025-09-18' },
];

export const employeeAttendanceSeed: EmployeeAttendanceRecord[] = [
  { id: 1, date: '2026-12-24', checkIn: '09:05 AM', checkOut: '06:15 PM', hours: 9, status: 'Present' },
  { id: 2, date: '2026-12-23', checkIn: '09:20 AM', checkOut: '06:10 PM', hours: 8.5, status: 'Present' },
  { id: 3, date: '2026-12-22', checkIn: '09:00 AM', checkOut: '06:05 PM', hours: 9, status: 'Present' },
  { id: 4, date: '2026-12-21', checkIn: '09:30 AM', checkOut: '02:00 PM', hours: 4.5, status: 'Half Day' },
  { id: 5, date: '2026-12-18', checkIn: '09:15 AM', checkOut: '06:20 PM', hours: 9, status: 'Present' },
];

export const employeeTimesheetSeed: TimesheetEntry[] = [
  { id: 1, project: 'Cloud Migration', task: 'API Development', hours: 5, date: '2026-12-21', status: 'Approved' },
  { id: 2, project: 'Mobile App', task: 'UI Design', hours: 3, date: '2026-12-21', status: 'Approved' },
  { id: 3, project: 'Cloud Migration', task: 'Testing', hours: 8, date: '2026-12-22', status: 'Pending' },
  { id: 4, project: 'Data Analytics', task: 'Dashboard Development', hours: 8, date: '2026-12-23', status: 'Pending' },
  { id: 5, project: 'Mobile App', task: 'API Integration', hours: 8.5, date: '2026-12-24', status: 'Pending' },
  { id: 6, project: 'Cloud Migration', task: 'Sprint planning and review', hours: 6, date: '2026-12-25', status: 'Pending' },
];

export const employeeTaskSeed: EmployeeTask[] = [
  { id: 1, title: 'Complete API Documentation', project: 'Cloud Migration', priority: 'High', dueDate: '2026-12-26', status: 'In Progress', completed: false },
  { id: 2, title: 'Review Code Changes', project: 'Mobile App Development', priority: 'Medium', dueDate: '2026-12-27', status: 'Pending', completed: false },
  { id: 3, title: 'Update Database Schema', project: 'Data Analytics Platform', priority: 'High', dueDate: '2026-12-20', status: 'Overdue', completed: false },
  { id: 4, title: 'Prepare Presentation Slides', project: 'Cloud Migration', priority: 'Low', dueDate: '2026-12-30', status: 'Pending', completed: false },
  { id: 5, title: 'Fix Login Bug', project: 'Mobile App Development', priority: 'Critical', dueDate: '2026-12-18', status: 'Completed', completed: true },
];

export const employeeSupportTicketSeed: EmployeeSupportTicket[] = [
  { id: 'TKT-1234', subject: 'Laptop running slow', category: 'Hardware', priority: 'Medium', status: 'In Progress', createdOn: '2026-12-22', assignedTo: 'IT Support Team', description: 'The company laptop has become slower during normal project work.' },
  { id: 'TKT-1233', subject: 'Unable to access email', category: 'Email', priority: 'High', status: 'Resolved', createdOn: '2026-12-20', assignedTo: 'John Support', description: 'Email access was restored after the account configuration was refreshed.' },
  { id: 'TKT-1232', subject: 'VPN connection issues', category: 'Network', priority: 'High', status: 'Resolved', createdOn: '2026-12-18', assignedTo: 'Network Team', description: 'VPN connectivity dropped while working remotely.' },
  { id: 'TKT-1231', subject: 'Software installation request', category: 'Software', priority: 'Low', status: 'Closed', createdOn: '2026-12-15', assignedTo: 'IT Admin', description: 'Requested installation of approved development software.' },
];
