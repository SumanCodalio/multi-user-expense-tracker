import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { persistAuthHeaders } from '../lib/auth';

const AuthCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mx-auto flex min-h-[70vh] max-w-md items-center">
    <Card className="w-full shadow-sm">
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  </div>
);

export const SignIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError('');
    const response = await fetch('/api/auth/sign_in', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    setPending(false);
    if (!response.ok) {
      setError('Unable to sign in with that email and password.');
      return;
    }
    persistAuthHeaders(response.headers);
    const redirect = (location.state as { redirect?: string } | null)?.redirect || '/dashboard';
    navigate(redirect, { replace: true });
    window.location.reload();
  };

  return (
    <AuthCard title="Sign in">
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" disabled={pending} className="w-full">Sign in</Button>
        <Button type="button" variant="link" className="w-full" onClick={() => navigate('/auth/reset-password')}>Forgot Password?</Button>
      </form>
    </AuthCard>
  );
};

export const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, password_confirmation: password })
    });
    if (!response.ok) {
      setError('Unable to create account.');
      return;
    }
    persistAuthHeaders(response.headers);
    navigate('/dashboard', { replace: true });
    window.location.reload();
  };

  return (
    <AuthCard title="Create account">
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
        <div className="space-y-2"><Label>Password</Label><Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} /></div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <Button type="submit" className="w-full">Sign up</Button>
      </form>
    </AuthCard>
  );
};

export const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    await fetch('/api/auth/password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, redirect_url: `${window.location.origin}/auth/reset-password` })
    });
    setMessage('If that email exists, password reset instructions have been sent.');
  };

  return (
    <AuthCard title="Reset password">
      <form onSubmit={submit} className="space-y-4">
        <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></div>
        {message ? <p className="text-sm text-muted-foreground">{message}</p> : null}
        <Button type="submit" className="w-full">Send reset link</Button>
      </form>
    </AuthCard>
  );
};
