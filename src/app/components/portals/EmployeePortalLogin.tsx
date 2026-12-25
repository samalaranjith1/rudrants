import { useState } from 'react';
import { Eye, EyeOff, LogIn, Building2, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { toast } from 'sonner@2.0.3';

interface EmployeePortalLoginProps {
  onNavigate: (page: string) => void;
  onLogin: (role: 'employee' | 'manager' | 'admin') => void;
}

export function EmployeePortalLogin({ onNavigate, onLogin }: EmployeePortalLoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.employeeId || !formData.password) {
      toast.error('Please enter your credentials');
      return;
    }

    // Demo credentials
    if (formData.employeeId === 'admin' && formData.password === 'admin123') {
      toast.success('Welcome back, Administrator!');
      onLogin('admin');
      onNavigate('employee-portal-admin');
    } else if (formData.employeeId === 'manager' && formData.password === 'manager123') {
      toast.success('Welcome back, Manager!');
      onLogin('manager');
      onNavigate('employee-portal-dashboard');
    } else if (formData.employeeId === 'employee' && formData.password === 'emp123') {
      toast.success('Welcome back!');
      onLogin('employee');
      onNavigate('employee-portal-dashboard');
    } else {
      toast.error('Invalid credentials. Try: employee/emp123 or manager/manager123 or admin/admin123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-400 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-400 rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Glassy Card */}
      <div className="w-full max-w-md relative z-10">
        <Card className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl shadow-black/50">
          <CardHeader className="text-center space-y-6 pb-8">
            <div className="flex items-center justify-center">
              <div className="bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/30 text-white px-8 py-5 rounded-2xl inline-flex items-center shadow-lg">
                <Building2 className="h-7 w-7 mr-3" />
                <span className="text-2xl font-semibold tracking-wide">Rudrants</span>
                <Sparkles className="h-5 w-5 ml-2 text-yellow-300" />
              </div>
            </div>
            <div>
              <CardTitle className="text-3xl text-white mb-2">Employee Self Service</CardTitle>
              <p className="text-blue-100 text-lg">Sign in to access your portal</p>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="employeeId" className="text-white text-sm">Employee ID / Email</Label>
                <Input
                  id="employeeId"
                  value={formData.employeeId}
                  onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                  placeholder="Enter your employee ID or email"
                  className="mt-2 bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-xl focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="password" className="text-white text-sm">Password</Label>
                  <button
                    type="button"
                    onClick={() => toast.info('Password reset is unavailable in this demo. Contact the portal administrator.')}
                    className="text-sm text-blue-200 hover:text-white transition-colors duration-200"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter your password"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-xl focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/50 border-0 h-12 text-base transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/60 hover:scale-[1.02]" 
                size="lg"
              >
                <LogIn className="mr-2 h-5 w-5" />
                Sign In
              </Button>
            </form>

            <div className="mt-6 p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg">
              <p className="mb-3 text-white flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
                Demo Credentials:
              </p>
              <div className="space-y-2 text-blue-100 text-sm">
                <p className="flex items-center justify-between">
                  <span>• Employee:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">employee / emp123</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>• Manager:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">manager / manager123</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>• Admin:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">admin / admin123</span>
                </p>
              </div>
            </div>

            <div className="mt-6 text-center space-y-3">
              <div className="text-sm text-blue-100">
                First time user? <button type="button" onClick={() => toast.info('Account activation is unavailable in this demo. Contact the portal administrator.')} className="text-white hover:text-blue-200 transition-colors duration-200 underline">Activate Account</button>
              </div>
              <button
                onClick={() => onNavigate('home')}
                className="text-white hover:text-blue-200 text-sm inline-flex items-center transition-all duration-200 hover:translate-x-[-4px]"
              >
                ← Back to Corporate Website
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}