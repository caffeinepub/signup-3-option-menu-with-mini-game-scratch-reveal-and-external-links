import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart } from 'lucide-react';

export default function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const allFieldsFilled = name.trim() !== '' && password.trim() !== '' && confirmPassword.trim() !== '';

  const handleCreate = () => {
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }
    navigate({ to: '/menu' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-rose-200 dark:border-rose-800">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <Heart className="w-16 h-16 text-rose-500 fill-rose-500 animate-pulse" />
          </div>
          <CardTitle className="text-3xl font-bold text-rose-600 dark:text-rose-400">
            Welcome
          </CardTitle>
          <CardDescription className="text-base">
            Create your account to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 text-base border-rose-200 focus:border-rose-400 focus:ring-rose-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-base">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 text-base border-rose-200 focus:border-rose-400 focus:ring-rose-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-base">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-12 text-base border-rose-200 focus:border-rose-400 focus:ring-rose-400"
            />
          </div>
          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-md">
              <p className="text-sm text-destructive text-center">{error}</p>
            </div>
          )}
          {allFieldsFilled && (
            <Button
              onClick={handleCreate}
              className="w-full h-12 text-base bg-rose-500 hover:bg-rose-600 text-white shadow-lg"
            >
              Create
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
