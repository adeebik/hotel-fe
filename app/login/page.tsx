"use client";

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/AuthContext"

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const res = await api.login({ email, password });
      if (res.success && res.data.token) {
        login(res.data.token, res.data.user);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542314831-c6a4d14faaf2?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
      <Card className="w-full max-w-[440px] shrink-0 relative z-10 animate-in fade-in zoom-in-95 duration-500 shadow-2xl shadow-black/40 border-outline-variant">
        <CardHeader className="text-center pt-8 pb-4">
          <CardTitle className="text-4xl tracking-tighter text-on-surface">Welcome back</CardTitle>
          <CardDescription className="text-on-surface-variant/70 mt-3 body-md font-medium">Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="p-4 text-sm text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}
            <div className="space-y-2">
              <label htmlFor="email" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Email address</label>
              <Input id="email" type="email" placeholder="name@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Password</label>
                <Link href="#" className="label-sm text-primary hover:text-primary/80 transition-all">Forgot password?</Link>
              </div>
              <Input id="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <Button className="w-full h-12 text-lg mt-4" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
          
          <div className="mt-10 text-center text-sm text-on-surface-variant font-medium">
            Don't have an account?{' '}
            <Link href="/signup" className="text-primary hover:brightness-110 transition-all underline underline-offset-4 decoration-primary/30">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

