import { useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, Calendar, Edit, Upload } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { notifyDemoAction } from '../portalDemo';

interface EmployeeProfileProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeProfile({ onNavigate, userRole = 'employee' }: EmployeeProfileProps) {
  const profile = {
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

  const [emergency, setEmergency] = useState({
    name: 'Jane Doe',
    relationship: 'Spouse',
    phone: '+1 (555) 987-6543',
    email: 'jane.doe@email.com',
  });

  const documents = [
    { id: 1, name: 'Offer Letter', type: 'PDF', size: '245 KB', uploadedOn: '2020-06-01' },
    { id: 2, name: 'Employment Contract', type: 'PDF', size: '187 KB', uploadedOn: '2020-06-01' },
    { id: 3, name: 'ID Proof - Passport', type: 'PDF', size: '892 KB', uploadedOn: '2020-06-10' },
    { id: 4, name: 'Address Proof', type: 'PDF', size: '456 KB', uploadedOn: '2020-06-10' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-profile" userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Profile editing')}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Profile Header */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarFallback className="bg-blue-600 text-white text-2xl">JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h1 className="mb-1">{profile.name}</h1>
                        <p className="text-gray-600 mb-2">{profile.designation}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            {profile.employeeId}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            Joined {new Date(profile.joinDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge>{profile.employmentType}</Badge>
                        <Badge variant="secondary">{profile.workMode}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList>
                <TabsTrigger value="personal">Personal Information</TabsTrigger>
                <TabsTrigger value="employment">Employment Details</TabsTrigger>
                <TabsTrigger value="emergency">Emergency Contact</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label>Full Name</Label>
                        <Input value={profile.name} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Employee ID</Label>
                        <Input value={profile.employeeId} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Email Address</Label>
                        <Input value={profile.email} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Phone Number</Label>
                        <Input value={profile.phone} className="mt-1" readOnly />
                      </div>
                      <div className="md:col-span-2">
                        <Label>Location</Label>
                        <Input value={profile.location} className="mt-1" readOnly />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="employment">
                <Card>
                  <CardHeader>
                    <CardTitle>Employment Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label>Designation</Label>
                        <Input value={profile.designation} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Department</Label>
                        <Input value={profile.department} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Direct Manager</Label>
                        <Input value={profile.manager} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Reporting To</Label>
                        <Input value={profile.reportingTo} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Date of Joining</Label>
                        <Input value={new Date(profile.joinDate).toLocaleDateString()} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Employment Type</Label>
                        <Input value={profile.employmentType} className="mt-1" readOnly />
                      </div>
                      <div>
                        <Label>Work Mode</Label>
                        <Input value={profile.workMode} className="mt-1" readOnly />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="emergency">
                <Card>
                  <CardHeader>
                    <CardTitle>Emergency Contact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="emergency-name">Contact Name</Label>
                        <Input id="emergency-name" value={emergency.name} onChange={(event) => setEmergency((current) => ({ ...current, name: event.target.value }))} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="emergency-relationship">Relationship</Label>
                        <Input id="emergency-relationship" value={emergency.relationship} onChange={(event) => setEmergency((current) => ({ ...current, relationship: event.target.value }))} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="emergency-phone">Phone Number</Label>
                        <Input id="emergency-phone" value={emergency.phone} onChange={(event) => setEmergency((current) => ({ ...current, phone: event.target.value }))} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="emergency-email">Email Address</Label>
                        <Input id="emergency-email" value={emergency.email} onChange={(event) => setEmergency((current) => ({ ...current, email: event.target.value }))} className="mt-1" />
                      </div>
                    </div>
                    <div className="mt-6">
                      <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Emergency contact update')}>
                        Update Emergency Contact
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>My Documents</CardTitle>
                      <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Document upload')}>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Document
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Document Name</th>
                            <th className="text-left py-3 px-4">Type</th>
                            <th className="text-left py-3 px-4">Size</th>
                            <th className="text-left py-3 px-4">Uploaded On</th>
                            <th className="text-center py-3 px-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {documents.map((doc) => (
                            <tr key={doc.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4">{doc.name}</td>
                              <td className="py-3 px-4">
                                <Badge variant="secondary">{doc.type}</Badge>
                              </td>
                              <td className="py-3 px-4">{doc.size}</td>
                              <td className="py-3 px-4">{new Date(doc.uploadedOn).toLocaleDateString()}</td>
                              <td className="py-3 px-4 text-center">
                                <Button variant="ghost" size="sm" onClick={() => notifyDemoAction('Employee document preview')}>View</Button>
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
