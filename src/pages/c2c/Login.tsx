import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { checkPassword, setAuthenticated, isAuthenticated } from '@/lib/c2c/auth';
import { toast } from 'sonner';
import c2cLogo from '@/assets/c2c-logo.png';
import vosbLogo from '@/assets/vosb-logo.jpg';
import sdvosbLogo from '@/assets/sdvosb-logo.jpg';
import { Lock } from 'lucide-react';

const Login = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/c2c/status');
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (checkPassword(password)) {
      setAuthenticated();
      toast.success('Welcome to C2C Portal');
      navigate('/c2c/status');
    } else {
      toast.error('Invalid password');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2240] via-[#0A2240] to-[#FF6B1A]/20 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-[#FF6B1A]/20 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={c2cLogo} alt="C2C Logo" className="h-24" />
          </div>
          <CardTitle className="text-3xl font-bold text-[#0A2240]">
            Welcome to C2C Command
          </CardTitle>
          <CardDescription className="text-lg">
            Government Contract Readiness Platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#0A2240] font-semibold">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-[#6B7280]" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter portal password"
                  className="pl-10 border-[#E5E7EB] focus:border-[#FF6B1A] focus:ring-[#FF6B1A]"
                  required
                />
              </div>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-[#FF6B1A] hover:bg-[#FF6B1A]/90 text-white font-semibold py-6 text-lg"
            >
              Access Portal
            </Button>
          </form>
          
          {/* Certification Logos */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600 mb-3 font-medium">
              Certified Veteran-Owned Business
            </p>
            <div className="flex justify-center items-center gap-6">
              <img 
                src={vosbLogo} 
                alt="VOSB - Veteran Owned Small Business" 
                className="h-24 w-24 object-contain"
              />
              <img 
                src={sdvosbLogo} 
                alt="SDVOSB - Service Disabled Veteran Owned Small Business" 
                className="h-24 w-24 object-contain"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
