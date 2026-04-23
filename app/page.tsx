"use client";

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { MapPin, Star, Globe, DollarSign, Search } from "lucide-react"
import Link from "next/link"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/AuthContext"

export default function Home() {
  const { user } = useAuth();
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [searchCountry, setSearchCountry] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    if (user) {
      loadHotels();
    } else {
      setLoading(false);
    }
  }, [user, searchCity, searchCountry, minPrice, maxPrice]);

  const loadHotels = async () => {
    try {
      const res = await api.getHotels({
        city: searchCity,
        country: searchCountry,
        minPrice,
        maxPrice
      });
      if (res.success) {
        setHotels(Array.isArray(res.data) ? res.data : []);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load hotels');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-on-surface">Loading hotels...</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex-1">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-on-surface mb-3">Experience the Extraordinary</h1>
          <p className="text-on-surface-variant body-lg max-w-2xl">Discover hand-picked premium properties for your next world-class experience.</p>
        </div>
        
        <div className="w-full bg-surface-container-low/50 backdrop-blur-xl border border-outline-variant p-6 rounded-2xl flex flex-wrap gap-6 items-end shadow-2xl shadow-black/20">
          <div className="flex-1 min-w-[200px] space-y-2">
            <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1 flex items-center gap-2">
              City
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Where are you going?" 
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-sm text-on-surface focus:bg-surface-container-high focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-on-surface-variant/50"
              />
            </div>
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1 flex items-center gap-2">
              Country
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              <select 
                value={searchCountry}
                onChange={(e) => setSearchCountry(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-sm text-on-surface focus:bg-surface-container-high focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">All Countries</option>
                <option value="France">France</option>
                <option value="USA">USA</option>
                <option value="UAE">UAE</option>
                <option value="Japan">Japan</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1 flex items-center gap-2">
              Price Range
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              <select 
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-sm text-on-surface focus:bg-surface-container-high focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Any Price</option>
                <option value="500">Up to $500</option>
                <option value="1500">Up to $1,500</option>
                <option value="3000">Up to $3,000</option>
                <option value="5000">Up to $5,000+</option>
              </select>
            </div>
          </div>

          <div className="flex-1 min-w-[150px] space-y-2">
            <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1 flex items-center gap-2">
              Min Rating
            </label>
            <div className="relative">
              <Star className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              <select 
                className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-sm text-on-surface focus:bg-surface-container-high focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5 Stars & Up</option>
                <option value="4">4.0 Stars & Up</option>
                <option value="3.5">3.5 Stars & Up</option>
              </select>
            </div>
          </div>

          <Button 
            onClick={loadHotels}
            className="h-[46px] px-8 bg-primary text-on-primary hover:bg-primary-fixed shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            <span>Search Hotels</span>
          </Button>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-on-surface">Recommended for you</h2>
        <Button variant="ghost" className="text-primary">View all</Button>
      </div>

      {error && <div className="mb-6 p-4 text-error bg-error-container rounded-lg">{error}</div>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel, i) => (
          <Card 
            key={hotel.id} 
            className="group overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
            style={{ animationDelay: `${Math.min(i * 100, 500)}ms` }}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={hotel.image || `https://images.unsplash.com/photo-${[
                  '1542314831-c6a4d14faaf2',
                  '1566073771259-6a8506099945',
                  '1582719478250-c89cae4df85b',
                  '1520250497591-112f2f40a3f4',
                  '1571896349842-33c89424de2d',
                  '1445019980597-93fa8acb246c'
                ][i % 6]}?auto=format&fit=crop&q=80&w=800`}
                alt={hotel.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute right-3 top-3 flex gap-2">
                {(hotel.amenities || []).slice(0, 2).map((tag: string) => (
                  <Badge key={tag} className="bg-surface-container-low/90 backdrop-blur-md">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            
            <CardContent className="flex flex-1 flex-col p-6 relative z-10">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm text-tertiary">
                  <Star className="h-4 w-4 fill-tertiary" />
                  <span className="font-semibold">{hotel.rating}</span>
                  <span className="text-on-surface-variant">({hotel.totalReviews || 0})</span>
                </div>
              </div>
              <h3 className="mb-1 text-xl font-bold text-on-surface transition-colors group-hover:text-primary">{hotel.name}</h3>
              <div className="mb-4 flex items-center gap-1 text-on-surface-variant">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{hotel.city}, {hotel.country}</span>
              </div>
              
              <div className="mt-auto flex items-end justify-between pt-4 border-t border-outline-variant">
                <div>
                  <span className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Starts from</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-primary">${hotel.minPricePerNight || '---'}</span>
                    <span className="text-sm text-on-surface-variant">/night</span>
                  </div>
                </div>
                <Link href={`/hotels/${hotel.id}`}>
                  <Button variant="secondary" size="sm" className="shadow-none">View Details</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {hotels.length === 0 && !loading && !error && (
        <div className="text-center py-20 text-on-surface-variant">
          No hotels found. Check back later!
        </div>
      )}
    </div>
  )
}
