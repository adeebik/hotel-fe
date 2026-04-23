"use client";

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/AuthContext"
import { Button } from "@/components/ui/Button"

import { Search, Filter, MapPin, Star, Calendar } from "lucide-react"
import { ReviewModal } from "@/components/ReviewModal"

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      const res = await api.getBookings();
      if (res.success) {
        setBookings(Array.isArray(res.data) ? res.data : []);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id: string) => {
    try {
      await api.cancelBooking(id);
      loadBookings();
    } catch (err: any) {
      alert(err.message || 'Failed to cancel booking');
    }
  }

  const stats = {
    upcoming: bookings.filter(b => b.status === 'confirmed' && new Date(b.checkInDate) > new Date()).length,
    completed: bookings.filter(b => b.status === 'confirmed' && new Date(b.checkOutDate) < new Date()).length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    rate: bookings.length > 0 ? Math.round((bookings.filter(b => b.status === 'cancelled').length / bookings.length) * 100) : 0
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-on-surface">Loading bookings...</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2">My Bookings</h1>
        <p className="text-on-surface-variant body-lg">Manage your upcoming stays and past experiences at our world-class properties.</p>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between animate-in fade-in duration-700">
            <div className="flex bg-surface-container border border-outline-variant p-1 rounded-xl">
              {['all', 'confirmed', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-6 py-2.5 rounded-lg text-sm font-bold capitalize transition-all ${
                    filter === tab 
                      ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
                <input 
                  type="text" 
                  placeholder="Search reservations..." 
                  className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-sm text-on-surface focus:border-primary outline-none transition-all"
                />
              </div>
              <Button variant="ghost" className="border border-outline-variant px-4">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {error && <div className="p-4 text-error bg-error-container/20 border border-error/20 rounded-xl animate-shake font-medium">{error}</div>}

          <div className="space-y-6">
            {bookings.length === 0 ? (
              <Card className="p-12 text-center border-dashed border-2 border-outline-variant">
                <div className="text-on-surface-variant body-lg">You don't have any bookings yet.</div>
              </Card>
            ) : (
              bookings
                .filter(b => filter === 'all' || b.status === filter)
                .map((booking, i) => (
                <Card key={booking.id} className="group animate-in fade-in slide-in-from-bottom-8 duration-700 overflow-hidden border-outline-variant hover:border-primary/30 transition-all shadow-lg hover:shadow-black/40" style={{ animationDelay: `${i * 100}ms` }}>
                  <CardContent className="p-0 flex flex-col md:flex-row">
                    <div className="w-full md:w-72 aspect-[4/3] md:aspect-square relative overflow-hidden shrink-0">
                      <img 
                        src={`https://images.unsplash.com/photo-${['1542314831-c6a4d14faaf2', '1566073771259-6a8506099945', '1582719478250-c89cae4df85b'][i % 3]}?auto=format&fit=crop&q=80&w=400`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        alt={booking.hotelName}
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant={booking.status === 'confirmed' ? 'success' : 'default'} className="uppercase text-[10px] tracking-widest px-3 bg-black/60 backdrop-blur-md border-white/10 text-white">
                          ● {booking.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-8 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-2xl font-bold text-on-surface group-hover:text-primary transition-colors">{booking.hotelName}</h3>
                          <div className="text-2xl font-bold text-on-surface">${booking.totalPrice}</div>
                        </div>
                        <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-6">
                          <MapPin className="h-4 w-4" />
                          <span>DUBAI MARINA, UAE</span>
                        </div>

                        <div className="grid grid-cols-2 gap-8 mb-8">
                          <div>
                            <div className="label-sm text-on-surface-variant uppercase tracking-widest mb-1">Check-in</div>
                            <div className="font-bold text-on-surface">{new Date(booking.checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                          </div>
                          <div>
                            <div className="label-sm text-on-surface-variant uppercase tracking-widest mb-1">Check-out</div>
                            <div className="font-bold text-on-surface">{new Date(booking.checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-6 border-t border-outline-variant">
                        {new Date(booking.checkOutDate) < new Date() && booking.status === 'confirmed' && (
                          <Button 
                            className="flex-1 bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border border-primary/20"
                            onClick={() => {
                              setSelectedBooking(booking);
                              setShowReviewModal(true);
                            }}
                          >
                            Write a Review
                          </Button>
                        )}
                        {booking.status === 'confirmed' && (
                          <Button 
                            variant="ghost" 
                            className="flex-1 text-error hover:bg-error/10 border border-error/20"
                            onClick={() => handleCancel(booking.id)}
                          >
                            Cancel Booking
                          </Button>
                        )}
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
            <h3 className="text-xl font-bold text-on-surface mb-8">Reservation Summary</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Upcoming Trips</span>
                <Badge className="bg-primary/20 text-primary px-3">{stats.upcoming}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Completed Stays</span>
                <Badge className="bg-secondary/20 text-secondary px-3">{stats.completed}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant font-medium">Cancellation Rate</span>
                <span className="font-bold text-error">{stats.rate}%</span>
              </div>
            </div>

            <div className="mt-10 p-6 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="text-primary font-bold text-sm mb-2 flex items-center gap-2">
                <Star className="h-4 w-4 fill-primary" />
                Elite Rewards
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">As a Platinum Guest, you have 24/7 access to our luxury concierge service for all active bookings.</p>
            </div>
          </Card>
        </div>
      </div>

      {showReviewModal && selectedBooking && (
        <ReviewModal 
          booking={selectedBooking} 
          onClose={() => setShowReviewModal(false)} 
          onSuccess={() => {
            loadBookings();
            setShowReviewModal(false);
          }}
        />
      )}
    </div>
  );
}
