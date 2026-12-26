import { useState } from 'react';
import { Eye, EyeOff, LogIn, Sparkles, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';
import { BrandLogo } from '../BrandLogo';
import { login as authenticate, registerJobSeeker, type AuthSession } from '../../services/modules/authService';
import { PortalAccessNotice } from './PortalAccessNotice';
import { apiConfig } from '../../services/api/apiConfig';

interface JobSeekerPortalLoginProps {
  onNavigate: (page: string) => void;
  onLogin: (session: AuthSession) => void;
}

export function JobSeekerPortalLogin({ onNavigate, onLogin }: JobSeekerPortalLoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [registration, setRegistration] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error('Please enter your credentials');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authenticate({ portal: 'jobseeker', identifier: formData.email, password: formData.password });
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      onLogin(response.data);
      toast.success('Welcome to your Job Portal!');
      onNavigate('jobseeker-portal-dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to sign in. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = async () => {
    if (registration.password !== registration.confirmPassword) {
      toast.error('The passwords do not match.');
      return;
    }
    setIsRegistering(true);
    try {
      const response = await registerJobSeeker({
        name: registration.name,
        email: registration.email,
        password: registration.password,
      });
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      onLogin(response.data);
      setRegistrationOpen(false);
      toast.success('Demo Job Seeker account created.');
      onNavigate('jobseeker-portal-dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to create the demo account.');
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 via-orange-700 to-red-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-20 w-80 h-80 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 -right-20 w-80 h-80 bg-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Glassy Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl shadow-black/50">
          <CardHeader className="text-center space-y-6 pb-8">
            <div className="flex items-center justify-center text-white">
              <BrandLogo compact showName />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/30 to-red-500/30 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
                <Briefcase className="h-4 w-4" />
                <span className="text-sm">Career Portal</span>
              </div>
              <CardTitle className="text-3xl text-white mb-2">Job Seeker Portal</CardTitle>
              <p className="text-orange-100 text-lg">Find your dream career with us</p>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-white text-sm">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="mt-2 bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-xl focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="password" className="text-white text-sm">Password</Label>
                  <button
                    type="button"
                    onClick={() => toast.info('Password reset is unavailable in this demo. Contact the portal administrator.')}
                    className="text-sm text-orange-200 hover:text-white transition-colors duration-200"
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
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg shadow-orange-500/50 border-0 h-12 text-base transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/60 hover:scale-[1.02]" 
                size="lg"
              >
                <LogIn className="mr-2 h-5 w-5" />
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            <PortalAccessNotice portal="job seeker">
            <div className="mt-6 p-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl border border-white/20 shadow-lg">
              <p className="mb-3 text-white flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
                Demo Credentials:
              </p>
              <div className="space-y-2 text-orange-100 text-sm">
                <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span>• Email:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">jobseeker@example.com</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span>• Password:</span> 
                  <span className="font-mono bg-white/10 px-3 py-1 rounded">job123</span>
                </p>
              </div>
            </div>
            </PortalAccessNotice>

            <div className="mt-6 text-center space-y-3">
              <div className="text-sm text-orange-100">
                Don't have an account? 
                <button 
                  onClick={() => setRegistrationOpen(true)}
                  className="text-white hover:text-orange-200 transition-colors duration-200 underline ml-1"
                >
                  Create Account
                </button>
              </div>
              <button
                onClick={() => onNavigate('home')}
                className="text-white hover:text-orange-200 text-sm inline-flex items-center transition-all duration-200 hover:translate-x-[-4px]"
              >
                ← Back to Corporate Website
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      <Dialog open={registrationOpen} onOpenChange={setRegistrationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a Job Seeker demo account</DialogTitle>
            <DialogDescription>
              {apiConfig.mode === 'http'
                ? 'Your account is stored securely by the Rudrants backend. Use a unique password.'
                : 'This account and its password are stored in this browser only. Do not use a real or reused password.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label htmlFor="registration-name">Full name</Label><Input id="registration-name" autoComplete="name" value={registration.name} onChange={(event) => setRegistration((current) => ({ ...current, name: event.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="registration-email">Email address</Label><Input id="registration-email" type="email" autoComplete="email" value={registration.email} onChange={(event) => setRegistration((current) => ({ ...current, email: event.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="registration-password">Password (minimum 8 characters)</Label><Input id="registration-password" type="password" autoComplete="new-password" value={registration.password} onChange={(event) => setRegistration((current) => ({ ...current, password: event.target.value }))} /></div>
            <div className="space-y-2"><Label htmlFor="registration-confirm-password">Confirm password</Label><Input id="registration-confirm-password" type="password" autoComplete="new-password" value={registration.confirmPassword} onChange={(event) => setRegistration((current) => ({ ...current, confirmPassword: event.target.value }))} /></div>
            <Button className="w-full" onClick={handleRegister} disabled={isRegistering}>{isRegistering ? 'Creating account…' : 'Create demo account'}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
