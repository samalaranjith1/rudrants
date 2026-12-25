import { useState } from 'react';
import { ArrowLeft, FileText, Download, Eye, Folder, Upload } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { notifyDemoAction } from '../portalDemo';

interface ClientDocumentsProps {
  onNavigate: (page: string) => void;
}

export function ClientDocuments({ onNavigate }: ClientDocumentsProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Documents');

  const documents = [
    {
      id: 1,
      name: 'Project Proposal - Cloud Migration.pdf',
      type: 'PDF',
      size: '2.4 MB',
      category: 'Proposals',
      project: 'Cloud Migration',
      uploadedBy: 'Sarah Johnson',
      uploadDate: '2025-06-01',
    },
    {
      id: 2,
      name: 'Technical Specifications.docx',
      type: 'DOCX',
      size: '1.2 MB',
      category: 'Technical',
      project: 'Cloud Migration',
      uploadedBy: 'John Smith',
      uploadDate: '2025-06-15',
    },
    {
      id: 3,
      name: 'Project Timeline.xlsx',
      type: 'XLSX',
      size: '856 KB',
      category: 'Planning',
      project: 'Cloud Migration',
      uploadedBy: 'Emily Rodriguez',
      uploadDate: '2025-07-01',
    },
    {
      id: 4,
      name: 'Mobile App Wireframes.fig',
      type: 'FIG',
      size: '15.3 MB',
      category: 'Design',
      project: 'Mobile App Development',
      uploadedBy: 'Michael Chen',
      uploadDate: '2025-08-20',
    },
    {
      id: 5,
      name: 'API Documentation.pdf',
      type: 'PDF',
      size: '3.8 MB',
      category: 'Technical',
      project: 'Mobile App Development',
      uploadedBy: 'David Patel',
      uploadDate: '2025-09-10',
    },
    {
      id: 6,
      name: 'Contract Agreement.pdf',
      type: 'PDF',
      size: '1.5 MB',
      category: 'Contracts',
      project: 'General',
      uploadedBy: 'Admin',
      uploadDate: '2025-05-15',
    },
    {
      id: 7,
      name: 'Data Analytics Dashboard Mockups.pdf',
      type: 'PDF',
      size: '8.2 MB',
      category: 'Design',
      project: 'Data Analytics Platform',
      uploadedBy: 'Sarah Johnson',
      uploadDate: '2025-04-15',
    },
    {
      id: 8,
      name: 'Monthly Progress Report - October.pdf',
      type: 'PDF',
      size: '2.1 MB',
      category: 'Reports',
      project: 'General',
      uploadedBy: 'John Smith',
      uploadDate: '2025-11-01',
    },
  ];

  const categories = [
    { name: 'All Documents', count: documents.length },
    { name: 'Proposals', count: documents.filter(d => d.category === 'Proposals').length },
    { name: 'Contracts', count: documents.filter(d => d.category === 'Contracts').length },
    { name: 'Technical', count: documents.filter(d => d.category === 'Technical').length },
    { name: 'Design', count: documents.filter(d => d.category === 'Design').length },
    { name: 'Reports', count: documents.filter(d => d.category === 'Reports').length },
  ];
  const filteredDocuments = selectedCategory === 'All Documents'
    ? documents
    : documents.filter((document) => document.category === selectedCategory);

  const getFileIcon = (type: string) => {
    return <FileText className="h-10 w-10 text-blue-600" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={() => onNavigate('client-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>

            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Document upload')}>
              <Upload className="h-5 w-5 mr-2" />
              Upload Document
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="mb-8">Documents</h1>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Categories Sidebar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    aria-pressed={selectedCategory === category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedCategory === category.name ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <Folder className="h-5 w-5 text-blue-600 mr-3" />
                      <span>{category.name}</span>
                    </div>
                    <Badge variant="secondary">{category.count}</Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Documents List */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All Files</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="by-project">By Project</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                {filteredDocuments.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          {getFileIcon(doc.type)}
                          <div className="flex-1">
                            <h4 className="mb-1">{doc.name}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>{doc.size}</span>
                              <span>·</span>
                              <span>{doc.category}</span>
                              <span>·</span>
                              <span>{doc.project}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Uploaded by {doc.uploadedBy} on {new Date(doc.uploadDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Document preview')}>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Document download')}>
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="recent">
                {filteredDocuments.slice(0, 5).map((doc) => (
                  <Card key={doc.id} className="mb-4">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {getFileIcon(doc.type)}
                          <div>
                            <h4 className="mb-1">{doc.name}</h4>
                            <p className="text-sm text-gray-600">
                              {new Date(doc.uploadDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Document download')} aria-label={`Download ${doc.name}`}>
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="by-project">
                <div className="space-y-6">
                  {['Cloud Migration', 'Mobile App Development', 'Data Analytics Platform'].map((project) => (
                    <Card key={project}>
                      <CardHeader>
                        <CardTitle>{project}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {filteredDocuments.filter(d => d.project === project).map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                {getFileIcon(doc.type)}
                                <div>
                                  <p>{doc.name}</p>
                                  <p className="text-sm text-gray-600">{doc.size}</p>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Document download')} aria-label={`Download ${doc.name}`}>
                                  <Download className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
