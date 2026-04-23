"use client";

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import Link from "next/link"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/AuthContext"
import { TrendingUp, Hotel, Layers, DollarSign, MapPin, Plus, Star, Users } from "lucide-react"

export default function OwnerHotelsPage() {
  const { user } = useAuth();
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'owner') {
      loadHotels();
    }
  }, [user]);

  const loadHotels = async () => {
    try {
      const res = await api.getHotels();
      if (res.success) {
        const hotelsArray = Array.isArray(res.data) ? res.data : [];
        const owned = hotelsArray.filter((h: any) => h.ownerId === user?.id);
        setHotels(owned);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalProperties: hotels.length,
    totalRooms: hotels.reduce((acc, h) => acc + (h.rooms?.length || 0), 0),
    potentialRevenue: hotels.reduce((acc, h) => acc + (h.rooms?.reduce((rAcc: number, r: any) => rAcc + Number(r.pricePerNight), 0) || 0), 0),
    avgRating: hotels.length > 0 ? (hotels.reduce((acc, h) => acc + Number(h.rating), 0) / hotels.length).toFixed(1) : 0
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-on-surface">Loading properties...</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2">Owner Dashboard</h1>
          <p className="text-on-surface-variant body-lg">Manage your property portfolio and monitor performance metrics.</p>
        </div>
        <Link href="/owner/hotels/new">
          <Button className="bg-primary text-on-primary hover:bg-primary-fixed shadow-lg shadow-primary/20 flex items-center gap-2 h-12 px-6">
            <Plus className="h-5 w-5" />
            Add New Property
          </Button>
        </Link>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <h2 className="text-2xl font-bold text-on-surface">Your Properties</h2>
          
          <div className="space-y-6">
            {hotels.length === 0 ? (
              <Card className="p-12 text-center border-dashed border-2 border-outline-variant">
                <div className="text-on-surface-variant body-lg">You haven't added any properties yet.</div>
              </Card>
            ) : (
              hotels.map((hotel, i) => (
                <Card key={hotel.id} className="group animate-in fade-in slide-in-from-bottom-8 duration-700 overflow-hidden border-outline-variant hover:border-primary/30 transition-all shadow-lg hover:shadow-black/40" style={{ animationDelay: `${i * 100}ms` }}>
                  <CardContent className="p-0 flex flex-col md:flex-row">
                    <div className="w-full md:w-72 aspect-[4/3] relative overflow-hidden shrink-0">
                      <img 
                        src={`https://images.unsplash.com/photo-${['1542314831-c6a4d14faaf2', '1566073771259-6a8506099945', '1582719478250-c89cae4df85b'][i % 3]}?auto=format&fit=crop&q=80&w=400`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        alt={hotel.name}
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-black/60 backdrop-blur-md border-white/10 text-white font-bold px-3">
                          {hotel.rooms?.length || 0} Rooms
                        </Badge>
                      </div>
                    </div>

                    <div className="p-8 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">{hotel.name}</h3>
                          <div className="flex items-center gap-1 text-tertiary">
                            <Star className="h-4 w-4 fill-tertiary" />
                            <span className="font-bold">{hotel.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-6">
                          <MapPin className="h-4 w-4" />
                          <span>{hotel.city}, {hotel.country}</span>
                        </div>

                        {hotel.rooms && hotel.rooms.length > 0 && (
                          <div className="space-y-3">
                            <div className="label-sm text-on-surface-variant uppercase tracking-widest">Inventory Snapshot</div>
                            <div className="flex flex-wrap gap-2">
                              {hotel.rooms.slice(0, 4).map((room: any) => (
                                <div key={room.id} className="text-[11px] bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant flex items-center gap-2">
                                  <span className="font-bold text-on-surface">#{room.roomNumber}</span>
                                  <div className="flex items-center gap-1 text-on-surface-variant">
                                    <Users className="h-3 w-3" />
                                    <span>{room.maxOccupancy}</span>
                                  </div>
                                  <span className="text-primary font-bold">${room.pricePerNight}</span>
                                </div>
                              ))}
                              {hotel.rooms.length > 4 && (
                                <div className="text-[11px] bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant font-bold text-on-surface-variant">
                                  +{hotel.rooms.length - 4} more
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-4 pt-8 mt-6 border-t border-outline-variant">
                        <Link href={`/owner/hotels/${hotel.id}/rooms/new`} className="flex-1">
                          <Button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border border-primary/20">
                            Add Room
                          </Button>
                        </Link>
                        <Link href={`/hotels/${hotel.id}`} className="flex-1">
                          <Button variant="ghost" className="w-full border border-outline-variant">
                            Public View
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-surface-container border-outline-variant p-8 sticky top-24">
            <h3 className="text-xl font-bold text-on-surface mb-8 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Property Analytics
            </h3>
            
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Hotel className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Listings</div>
                  <div className="text-2xl font-bold text-on-surface">{stats.totalProperties} Active</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/10 rounded-xl">
                  <Layers className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Total Inventory</div>
                  <div className="text-2xl font-bold text-on-surface">{stats.totalRooms} Rooms</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-tertiary/10 rounded-xl">
                  <DollarSign className="h-5 w-5 text-tertiary" />
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Daily Potential</div>
                  <div className="text-2xl font-bold text-on-surface">${stats.potentialRevenue}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Star className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Avg Rating</div>
                  <div className="text-2xl font-bold text-on-surface">{stats.avgRating} / 5.0</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-secondary/5 rounded-2xl border border-secondary/10">
              <h4 className="text-secondary font-bold text-sm mb-2">Growth Tip</h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">Adding professional photos and 5+ amenities can increase your booking rate by up to 40%.</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
