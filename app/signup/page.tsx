"use client";

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await api.signup({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });
      router.push('/login?registered=true');
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542314831-c6a4d14faaf2?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
      <Card className="w-full max-w-[480px] shrink-0 relative z-10 animate-in fade-in zoom-in-95 duration-500 shadow-2xl shadow-black/40 border-outline-variant">
        <CardHeader className="text-center pt-8 pb-4">
          <CardTitle className="text-4xl tracking-tighter text-on-surface">Create an account</CardTitle>
          <CardDescription className="text-on-surface-variant/70 mt-3 body-md font-medium">Join EliteStay to book your next luxury experience</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="p-4 text-sm text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="firstName" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">First name</label>
                <Input id="firstName" required value={formData.firstName} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Last name</label>
                <Input id="lastName" required value={formData.lastName} onChange={handleChange} />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Email address</label>
              <Input id="email" type="email" placeholder="name@example.com" required value={formData.email} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Password</label>
              <Input id="password" type="password" required value={formData.password} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <label htmlFor="role" className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Account Type</label>
              <select 
                id="role" 
                required 
                className="flex h-12 w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface transition-all duration-200 focus:bg-surface-container focus:border-primary focus:ring-4 focus:ring-primary/10 focus-visible:outline-none appearance-none cursor-pointer"
                value={formData.role} 
                onChange={handleChange}
              >
                <option value="customer">Customer</option>
                <option value="owner">Hotel Owner</option>
              </select>
            </div>
            <Button className="w-full h-12 text-lg mt-6" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account'}
            </Button>
          </form>
          
          <div className="mt-10 text-center text-sm text-on-surface-variant font-medium">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:brightness-110 transition-all underline underline-offset-4 decoration-primary/30">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


