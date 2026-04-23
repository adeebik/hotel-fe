"use client";

import { useState, use } from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"

export default function AddRoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [formData, setFormData] = useState({
    roomNumber: '', roomType: '', pricePerNight: '', maxOccupancy: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.createRoom(id, {
        roomNumber: formData.roomNumber,
        roomType: formData.roomType,
        pricePerNight: parseFloat(formData.pricePerNight),
        maxOccupancy: parseInt(formData.maxOccupancy, 10)
      });
      router.push('/owner/hotels');
    } catch (err: any) {
      setError(err.message || 'Failed to add room');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-on-surface mb-8">Add Room to Property</h1>
      
      <Card className="animate-in fade-in zoom-in-95 duration-500 border-outline-variant">
        <CardContent className="p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="p-4 text-sm text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Room Number</label>
                <Input required value={formData.roomNumber} onChange={e => setFormData({...formData, roomNumber: e.target.value})} placeholder="e.g. 101" />
              </div>
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Room Type</label>
                <Input required value={formData.roomType} onChange={e => setFormData({...formData, roomType: e.target.value})} placeholder="e.g. Deluxe Suite" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Price per Night ($)</label>
                <Input type="number" required min="0" value={formData.pricePerNight} onChange={e => setFormData({...formData, pricePerNight: e.target.value})} placeholder="e.g. 150" />
              </div>
              <div className="space-y-2">
                <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Max Occupancy</label>
                <Input type="number" required min="1" value={formData.maxOccupancy} onChange={e => setFormData({...formData, maxOccupancy: e.target.value})} placeholder="e.g. 2" />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 text-lg mt-4 bg-primary text-on-primary hover:bg-primary-fixed shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
              {loading ? (
                <div className="h-4 w-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
              ) : <Plus className="h-5 w-5" />}
              <span>{loading ? 'Adding Room...' : 'Save Room'}</span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
