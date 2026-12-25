import { ArrowLeft, Construction } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent } from '../../ui/card';
import { EmployeeSidebar } from './EmployeeSidebar';

interface PlaceholderPageProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
  currentPage: string;
  title: string;
  description: string;
}

export function PlaceholderPage({ onNavigate, userRole = 'employee', currentPage, title, description }: PlaceholderPageProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage={currentPage} userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center">
            <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">{title}</h1>
              <p className="text-gray-600">{description}</p>
            </div>

            <Card>
              <CardContent className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
                  <Construction className="h-10 w-10 text-blue-600" />
                </div>
                <h2 className="mb-2">Not Available in Demo</h2>
                <p className="text-gray-600 max-w-md mx-auto">
                  This prototype does not connect to employee records or workflows. No changes can be submitted from this page.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
