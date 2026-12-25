import { useEffect, useState } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, Calendar, Edit, Upload, Download } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Avatar, AvatarFallback } from '../../ui/avatar';
import { EmployeeSidebar } from './EmployeeSidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Label } from '../../ui/label';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { DocumentUploadButton } from '../DocumentUploadButton';
import { downloadPortalDocument, getPortalDocumentFile, listPortalDocuments, type PortalDocument } from '../../../services/modules/documentService';
import { getPortalRecord, savePortalRecord } from '../../../services/modules/portalDataService';
import {
  employeeEmergencyContactSeed,
  employeeProfileSeed,
  type EmployeeEmergencyContact,
  type EmployeeProfileRecord,
} from '../../../services/mocks/employeeSeedData';

interface EmployeeProfileProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeeProfile({ onNavigate, userRole = 'employee' }: EmployeeProfileProps) {
  const [profile, setProfile] = useState<EmployeeProfileRecord>(employeeProfileSeed);
  const [profileDraft, setProfileDraft] = useState<EmployeeProfileRecord>(employeeProfileSeed);
  const [emergency, setEmergency] = useState<EmployeeEmergencyContact>(employeeEmergencyContactSeed);
  const [uploadedDocuments, setUploadedDocuments] = useState<PortalDocument[]>([]);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sampleDocumentName, setSampleDocumentName] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      getPortalRecord<EmployeeProfileRecord>('employee', 'profile'),
      getPortalRecord<EmployeeEmergencyContact>('employee', 'emergency-contact'),
      listPortalDocuments('employee'),
    ]).then(([profileResponse, emergencyResponse, documentResponse]) => {
      if (!active) return;
      if (!profileResponse.success) toast.error(profileResponse.message);
      else if (profileResponse.data) {
        setProfile(profileResponse.data);
        setProfileDraft(profileResponse.data);
      }
      if (!emergencyResponse.success) toast.error(emergencyResponse.message);
      else if (emergencyResponse.data) setEmergency(emergencyResponse.data);
      if (!documentResponse.success) toast.error(documentResponse.message);
      else setUploadedDocuments(documentResponse.data);
    }).catch((error) => toast.error(error instanceof Error ? error.message : 'Unable to load employee profile data.'));
    return () => { active = false; };
  }, []);

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleProfileSave = async () => {
    const updated = {
      ...profileDraft,
      name: profileDraft.name.trim(),
      phone: profileDraft.phone.trim(),
      location: profileDraft.location.trim(),
    };
    if (!updated.name || !updated.phone || !updated.location) {
      toast.error('Name, phone number, and location are required.');
      return;
    }
    const response = await savePortalRecord('employee', 'profile', updated);
    if (!response.success) {
      toast.error(response.message);
      return;
    }
    setProfile(updated);
    setIsProfileDialogOpen(false);
    toast.success('Profile saved in this browser.');
  };

  const handleEmergencySave = async () => {
    if (!emergency.name.trim() || !emergency.phone.trim()) {
      toast.error('Contact name and phone number are required.');
      return;
    }
    const response = await savePortalRecord('employee', 'emergency-contact', emergency);
    if (!response.success) {
      toast.error(response.message);
      return;
    }
    toast.success('Emergency contact saved in this browser.');
  };

  const handlePreview = async (documentId: string) => {
    const response = await getPortalDocumentFile('employee', documentId);
    if (!response.success) {
      toast.error(response.message);
      return;
    }
    setPreviewUrl(URL.createObjectURL(response.data.file));
  };

  const documents = [
    { id: 'seed-offer-letter', name: 'Offer Letter', type: 'PDF', size: '245 KB', uploadedOn: '2020-06-01', documentId: null },
    { id: 'seed-employment-contract', name: 'Employment Contract', type: 'PDF', size: '187 KB', uploadedOn: '2020-06-01', documentId: null },
    { id: 'seed-passport', name: 'ID Proof - Passport', type: 'PDF', size: '892 KB', uploadedOn: '2020-06-10', documentId: null },
    { id: 'seed-address-proof', name: 'Address Proof', type: 'PDF', size: '456 KB', uploadedOn: '2020-06-10', documentId: null },
    ...uploadedDocuments.map((document) => ({
      id: document.id,
      name: document.name,
      type: document.name.split('.').pop()?.toUpperCase() ?? 'FILE',
      size: `${(document.size / 1024).toFixed(1)} KB`,
      uploadedOn: document.uploadedAt.slice(0, 10),
      documentId: document.id,
    })),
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
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => {
                setProfileDraft(profile);
                setIsProfileDialogOpen(true);
              }}
            >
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
                      <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => void handleEmergencySave()}>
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
                      <DocumentUploadButton
                        portal="employee"
                        category="Employment"
                        className="bg-blue-600 hover:bg-blue-700"
                        onUploaded={(document) => setUploadedDocuments((current) => [document, ...current])}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Document
                      </DocumentUploadButton>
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
                                {doc.documentId ? (
                                  <>
                                    <Button variant="ghost" size="sm" onClick={() => void handlePreview(doc.documentId!)}>
                                      View
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={async () => {
                                      const response = await downloadPortalDocument('employee', doc.documentId!);
                                      if (!response.success) toast.error(response.message);
                                    }} aria-label={`Download ${doc.name}`}>
                                      <Download className="h-4 w-4" />
                                    </Button>
                                  </>
                                ) : (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSampleDocumentName(doc.name)}
                                  >
                                    View
                                  </Button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <Dialog open={isProfileDialogOpen} onOpenChange={setIsProfileDialogOpen}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit personal profile</DialogTitle>
                          <DialogDescription>Changes are saved to this browser&apos;s employee demo profile.</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="employee-profile-name">Full name</Label>
                            <Input id="employee-profile-name" value={profileDraft.name} onChange={(event) => setProfileDraft((current) => ({ ...current, name: event.target.value }))} />
                          </div>
                          <div>
                            <Label htmlFor="employee-profile-phone">Phone number</Label>
                            <Input id="employee-profile-phone" value={profileDraft.phone} onChange={(event) => setProfileDraft((current) => ({ ...current, phone: event.target.value }))} />
                          </div>
                          <div>
                            <Label htmlFor="employee-profile-location">Location</Label>
                            <Input id="employee-profile-location" value={profileDraft.location} onChange={(event) => setProfileDraft((current) => ({ ...current, location: event.target.value }))} />
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setIsProfileDialogOpen(false)}>Cancel</Button>
                            <Button onClick={() => void handleProfileSave()}>Save Profile</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Dialog open={Boolean(previewUrl)} onOpenChange={(open) => { if (!open) setPreviewUrl(null); }}>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Employee document preview</DialogTitle>
                          <DialogDescription>Uploaded document stored in this browser.</DialogDescription>
                        </DialogHeader>
                        {previewUrl && <iframe title="Employee document preview" src={previewUrl} className="h-[65vh] w-full rounded border" />}
                      </DialogContent>
                    </Dialog>
                    <Dialog open={sampleDocumentName !== null} onOpenChange={(open) => { if (!open) setSampleDocumentName(null); }}>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{sampleDocumentName}</DialogTitle>
                          <DialogDescription>This is an illustrative demo record; its original file is not available in the browser demo.</DialogDescription>
                        </DialogHeader>
                        <p className="text-sm text-gray-600">Upload a document to this profile to preview and download an actual file stored in this browser.</p>
                      </DialogContent>
                    </Dialog>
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
