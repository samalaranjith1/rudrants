import { useState } from 'react';
import { ArrowLeft, Search, Mail, Phone, Building2 } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';

interface DirectoryEmployee {
  id: number;
  name: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  location: string;
}

interface EmployeeDirectoryProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeDirectory({ onNavigate, userRole = 'employee' }: EmployeeDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<DirectoryEmployee | null>(null);
  const employees: DirectoryEmployee[] = [
    {
      id: 1,
      name: 'Jane Smith',
      designation: 'Engineering Manager',
      department: 'Technology',
      email: 'jane.smith@rudrants.com',
      phone: '+1 (555) 234-5678',
      location: 'New York',
    },
    {
      id: 2,
      name: 'Michael Johnson',
      designation: 'Director of Engineering',
      department: 'Technology',
      email: 'michael.j@rudrants.com',
      phone: '+1 (555) 345-6789',
      location: 'San Francisco',
    },
    {
      id: 3,
      name: 'Sarah Williams',
      designation: 'Senior Software Engineer',
      department: 'Technology',
      email: 'sarah.w@rudrants.com',
      phone: '+1 (555) 456-7890',
      location: 'New York',
    },
    {
      id: 4,
      name: 'David Brown',
      designation: 'Product Manager',
      department: 'Product',
      email: 'david.b@rudrants.com',
      phone: '+1 (555) 567-8901',
      location: 'Austin',
    },
    {
      id: 5,
      name: 'Emily Davis',
      designation: 'UX Designer',
      department: 'Design',
      email: 'emily.d@rudrants.com',
      phone: '+1 (555) 678-9012',
      location: 'Los Angeles',
    },
    {
      id: 6,
      name: 'Robert Taylor',
      designation: 'DevOps Engineer',
      department: 'Technology',
      email: 'robert.t@rudrants.com',
      phone: '+1 (555) 789-0123',
      location: 'Seattle',
    },
  ];
  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.designation} ${employee.department} ${employee.location}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-directory" userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
              
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search employees..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  aria-label="Search employees by name, role, department, or location"
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">Employee Directory</h1>
              <p className="text-gray-600">Find and connect with colleagues across the organization</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEmployees.map((employee) => {
                const initials = employee.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('');
                
                return (
                  <Card key={employee.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col items-center text-center mb-4">
                        <Avatar className="h-20 w-20 mb-3">
                          <AvatarFallback className="bg-blue-600 text-white text-xl">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="mb-1">{employee.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{employee.designation}</p>
                        <Badge variant="secondary">{employee.department}</Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Mail className="h-4 w-4" />
                          <span className="truncate">{employee.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="h-4 w-4" />
                          <span>{employee.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Building2 className="h-4 w-4" />
                          <span>{employee.location}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button asChild variant="outline" size="sm" className="flex-1">
                          <a href={`mailto:${employee.email}`}>
                            <Mail className="h-4 w-4 mr-1" />
                            Email
                          </a>
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => setSelectedEmployee(employee)}>
                          View Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            {filteredEmployees.length === 0 && (
              <p className="mt-6 rounded-lg border border-dashed p-6 text-center text-gray-600">
                No sample employees match this search.
              </p>
            )}
          </div>
        </div>
      </div>

      <Dialog open={selectedEmployee !== null} onOpenChange={(open) => {
        if (!open) setSelectedEmployee(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedEmployee?.name}</DialogTitle>
            <DialogDescription>Illustrative employee-directory profile for the frontend demo.</DialogDescription>
          </DialogHeader>
          {selectedEmployee && (
            <dl className="grid gap-3 sm:grid-cols-2">
              <div><dt className="text-sm text-gray-500">Role</dt><dd className="font-medium">{selectedEmployee.designation}</dd></div>
              <div><dt className="text-sm text-gray-500">Department</dt><dd className="font-medium">{selectedEmployee.department}</dd></div>
              <div><dt className="text-sm text-gray-500">Email</dt><dd className="break-all font-medium">{selectedEmployee.email}</dd></div>
              <div><dt className="text-sm text-gray-500">Phone</dt><dd className="font-medium">{selectedEmployee.phone}</dd></div>
              <div><dt className="text-sm text-gray-500">Location</dt><dd className="font-medium">{selectedEmployee.location}</dd></div>
              <div><dt className="text-sm text-gray-500">Employee ID</dt><dd className="font-medium">EMP-{selectedEmployee.id.toString().padStart(3, '0')}</dd></div>
            </dl>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}