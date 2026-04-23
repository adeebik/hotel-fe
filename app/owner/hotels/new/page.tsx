"use client";

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function CreateHotelPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '', description: '', city: '', country: '', amenities: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const amenitiesArr = formData.amenities.split(',').map(a => a.trim()).filter(a => a);
      const res = await api.createHotel({
        name: formData.name,
        description: formData.description,
        city: formData.city,
        country: formData.country,
        amenities: amenitiesArr
      });
      router.push('/owner/hotels');
    } catch (err: any) {
      setError(err.message || 'Failed to create property');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-on-surface mb-8">Add New Property</h1>
      
      <Card className="animate-in fade-in zoom-in-95 duration-500 border-outline-variant">
        <CardContent className="p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="p-4 text-sm text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}
            
            <div className="space-y-2">
              <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Property Name</label>
              <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. The Grand Palace" />
            </div>

            <div className="space-y-2">
              <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Description</label>
              <textarea 
                required 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="flex min-h-[120px] w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface transition-all duration-200 placeholder:text-on-surface-variant/50 focus:bg-surface-container focus:border-primary focus:ring-4 focus:ring-primary/10 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Describe your property..."
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">City</label>
                <Input required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Country</label>
                <Input required value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Amenities (comma separated)</label>
              <Input value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} placeholder="e.g. Pool, Spa, Free WiFi" />
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 text-lg mt-4">
              {loading ? 'Creating...' : 'Create Property'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
