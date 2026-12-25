import { ArrowLeft, Download, Eye, FileText, DollarSign, TrendingUp } from 'lucide-react';
import { Button } from '../../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Badge } from '../../ui/badge';
import { EmployeeSidebar } from './EmployeeSidebar';
import { notifyDemoAction } from '../portalDemo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';

interface EmployeePayrollProps {
  onNavigate: (page: string) => void;
  userRole?: 'employee' | 'manager' | 'admin';
}

export function EmployeePayroll({ onNavigate, userRole = 'employee' }: EmployeePayrollProps) {
  const payslips = [
    { id: 1, month: 'November 2024', gross: 6500, deductions: 1300, net: 5200, status: 'Paid', date: '2024-12-01' },
    { id: 2, month: 'October 2024', gross: 6500, deductions: 1300, net: 5200, status: 'Paid', date: '2024-11-01' },
    { id: 3, month: 'September 2024', gross: 6500, deductions: 1300, net: 5200, status: 'Paid', date: '2024-10-01' },
    { id: 4, month: 'August 2024', gross: 6500, deductions: 1300, net: 5200, status: 'Paid', date: '2024-09-01' },
    { id: 5, month: 'July 2024', gross: 6500, deductions: 1300, net: 5200, status: 'Paid', date: '2024-08-01' },
  ];

  const compensation = {
    baseSalary: 5000,
    hra: 800,
    specialAllowance: 500,
    transportAllowance: 200,
    totalGross: 6500,
    providentFund: 600,
    tax: 650,
    insurance: 50,
    totalDeductions: 1300,
    netSalary: 5200,
  };

  const ytdSummary = {
    grossEarned: 78000,
    taxPaid: 7800,
    netReceived: 62400,
    pfContribution: 7200,
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <EmployeeSidebar onNavigate={onNavigate} currentPage="employee-payroll" userRole={userRole} />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => onNavigate('employee-portal-dashboard')}>
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="mb-2">Compensation & Payslips</h1>
              <p className="text-gray-600">View your salary details and download payslips</p>
            </div>

            {/* YTD Summary */}
            <div className="grid md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">YTD Gross</p>
                      <p className="text-2xl">${ytdSummary.grossEarned.toLocaleString()}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">YTD Net</p>
                      <p className="text-2xl">${ytdSummary.netReceived.toLocaleString()}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">YTD Tax</p>
                      <p className="text-2xl">${ytdSummary.taxPaid.toLocaleString()}</p>
                    </div>
                    <FileText className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">YTD PF</p>
                      <p className="text-2xl">${ytdSummary.pfContribution.toLocaleString()}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="payslips" className="space-y-6">
              <TabsList>
                <TabsTrigger value="payslips">Payslips</TabsTrigger>
                <TabsTrigger value="breakdown">Salary Breakdown</TabsTrigger>
                <TabsTrigger value="tax">Tax Information</TabsTrigger>
              </TabsList>

              <TabsContent value="payslips">
                <Card>
                  <CardHeader>
                    <CardTitle>Payslip History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Month</th>
                            <th className="text-right py-3 px-4">Gross Salary</th>
                            <th className="text-right py-3 px-4">Deductions</th>
                            <th className="text-right py-3 px-4">Net Salary</th>
                            <th className="text-center py-3 px-4">Status</th>
                            <th className="text-center py-3 px-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {payslips.map((payslip) => (
                            <tr key={payslip.id} className="border-b hover:bg-gray-50">
                              <td className="py-3 px-4">{payslip.month}</td>
                              <td className="py-3 px-4 text-right">${payslip.gross.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right text-red-600">-${payslip.deductions.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right">${payslip.net.toLocaleString()}</td>
                              <td className="py-3 px-4 text-center">
                                <Badge variant="default" className="bg-green-600">
                                  {payslip.status}
                                </Badge>
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <Button variant="ghost" size="sm" onClick={() => notifyDemoAction('Payslip preview')}>
                                    <Eye className="h-4 w-4 mr-1" />
                                    View
                                  </Button>
                                  <Button variant="ghost" size="sm" onClick={() => notifyDemoAction('Payslip download')}>
                                    <Download className="h-4 w-4 mr-1" />
                                    Download
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="breakdown">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Monthly Earnings</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Base Salary</span>
                          <span>${compensation.baseSalary.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">HRA</span>
                          <span>${compensation.hra.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Special Allowance</span>
                          <span>${compensation.specialAllowance.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Transport Allowance</span>
                          <span>${compensation.transportAllowance.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-3 border-t-2">
                          <span>Total Gross Salary</span>
                          <span className="text-green-600">${compensation.totalGross.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Monthly Deductions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Provident Fund</span>
                          <span className="text-red-600">-${compensation.providentFund.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Income Tax</span>
                          <span className="text-red-600">-${compensation.tax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b">
                          <span className="text-gray-600">Health Insurance</span>
                          <span className="text-red-600">-${compensation.insurance.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-3 border-t-2 mt-6">
                          <span>Total Deductions</span>
                          <span className="text-red-600">-${compensation.totalDeductions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between py-3 bg-blue-50 -mx-6 px-6 rounded-lg mt-4">
                          <span>Net Salary</span>
                          <span className="text-blue-600">${compensation.netSalary.toLocaleString()}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="tax">
                <Card>
                  <CardHeader>
                    <CardTitle>Tax Information & Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="mb-2">Tax Declaration for FY 2024-25</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Submit your tax-saving investment declarations to optimize your tax deductions.
                        </p>
                        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => notifyDemoAction('Tax declaration submission')}>
                          Submit Tax Declaration
                        </Button>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-6">
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h4>Form 16 - FY 2023-24</h4>
                            <Badge>Available</Badge>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Tax form download')}>
                            <Download className="h-4 w-4 mr-2" />
                            Download Form 16
                          </Button>
                        </div>

                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h4>Investment Proofs</h4>
                            <Badge variant="secondary">Pending</Badge>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => notifyDemoAction('Investment proof upload')}>
                            <FileText className="h-4 w-4 mr-2" />
                            Upload Proofs
                          </Button>
                        </div>
                      </div>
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
