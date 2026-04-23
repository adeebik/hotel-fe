"use client";

import { useEffect, useState, use } from "react"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { MapPin, Star, Wifi, Coffee, Dumbbell, Car, Users, Calendar, User } from "lucide-react"
import { api } from "@/lib/api"
import { useAuth } from "@/lib/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function HotelDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuth();
  const router = useRouter();
  
  const [hotel, setHotel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState('1');
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    if (user && id) {
      loadHotel();
    } else {
      setLoading(false);
    }
  }, [user, id]);

  const loadHotel = async () => {
    try {
      const res = await api.getHotel(id);
      if (res.success) {
        const hotelData = res.data;
        // Inject a random image if none exists
        if (!hotelData.image) {
          hotelData.image = `https://images.unsplash.com/photo-${[
            '1542314831-c6a4d14faaf2',
            '1566073771259-6a8506099945',
            '1582719478250-c89cae4df85b',
            '1520250497591-112f2f40a3f4',
            '1571896349842-33c89424de2d'
          ][Math.abs(id.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % 5]}?auto=format&fit=crop&q=80&w=1200`;
        }
        setHotel(hotelData);
        if (hotelData.rooms && hotelData.rooms.length > 0) {
          setSelectedRoomId(hotelData.rooms[0].id);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load hotel details');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');
    setBookingSuccess(false);

    if (!selectedRoomId) {
      setBookingError('Please select a room.');
      return;
    }

    setBookingLoading(true);
    
    try {
      await api.createBooking({
        roomId: selectedRoomId,
        checkInDate,
        checkOutDate,
        guests: parseInt(guests, 10)
      });
      setBookingSuccess(true);
      setTimeout(() => router.push('/bookings'), 2000);
    } catch (err: any) {
      setBookingError(err.message || 'Failed to complete booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const selectedRoom = hotel?.rooms?.find((r: any) => r.id === selectedRoomId);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-on-surface">Loading hotel...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-error bg-error-container p-4">{error}</div>;
  if (!hotel) return <div className="min-h-screen flex items-center justify-center text-on-surface">Hotel not found.</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="success">Available</Badge>
            <div className="flex items-center gap-1 text-tertiary text-sm font-bold">
              <Star className="h-4 w-4 fill-tertiary" /> {hotel.rating || 0} ({hotel.total_reviews || 0} reviews)
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl text-on-surface mb-2">{hotel.name}</h1>
          <div className="flex items-center gap-1 text-on-surface-variant text-lg">
            <MapPin className="h-5 w-5" />
            <span>{hotel.city}, {hotel.country}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 animate-in fade-in zoom-in-95 duration-700 delay-150 fill-mode-both">
        <div className="md:col-span-2 relative aspect-[16/9] md:aspect-auto md:h-[500px] overflow-hidden rounded-2xl">
          <img src={hotel.image || "https://images.unsplash.com/photo-1542314831-c6a4d14faaf2?auto=format&fit=crop&q=80&w=1200"} alt="Main" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:h-[500px]">
          <div className="relative overflow-hidden rounded-2xl h-[150px] md:h-auto">
             <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600" alt="Room" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </div>
          <div className="relative overflow-hidden rounded-2xl h-[150px] md:h-auto">
             <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600" alt="Bathroom" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
          <section>
            <h2 className="mb-6 text-on-surface">About this hotel</h2>
            <p className="text-on-surface-variant body-lg">
              {hotel.description || "Experience the true essence of luxury and comfort at our exquisite property."}
            </p>
          </section>

          <section>
            <h2 className="mb-6 text-on-surface">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {(hotel.amenities || ["Wifi", "Pool"]).map((amenity: string) => (
                <div key={amenity} className="flex items-center gap-3 text-on-surface-variant p-4 bg-surface-container-low border border-outline-variant rounded-xl transition-all hover:border-primary/50">
                  <span className="capitalize font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-10 border-t border-outline-variant">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-on-surface">Guest Reviews</h2>
              <div className="flex items-center gap-2 px-4 py-2 bg-tertiary/10 rounded-full border border-tertiary/20">
                <Star className="h-4 w-4 fill-tertiary text-tertiary" />
                <span className="text-lg font-bold text-tertiary">{hotel.rating || '0.0'}</span>
                <span className="text-on-surface-variant text-sm">• {hotel.reviews?.length || 0} reviews</span>
              </div>
            </div>

            {/* Category Ratings Summary */}
            {hotel.reviews?.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-12 p-8 bg-surface-container-low rounded-2xl border border-outline-variant">
                {[
                  { label: 'Cleanliness', key: 'cleanliness', icon: Wifi },
                  { label: 'Service', key: 'service', icon: User },
                  { label: 'Location', key: 'location', icon: MapPin },
                  { label: 'Value for money', key: 'value', icon: Star }
                ].map((cat) => {
                  const avg = hotel.reviews.reduce((acc: number, r: any) => acc + (r[cat.key] || 0), 0) / hotel.reviews.length;
                  return (
                    <div key={cat.key} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-on-surface font-medium">{cat.label}</span>
                        <span className="font-bold text-primary">{avg.toFixed(1)}</span>
                      </div>
                      <div className="h-1.5 w-full bg-outline-variant rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${(avg / 5) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Individual Reviews List */}
            <div className="space-y-8">
              {hotel.reviews?.map((review: any) => (
                <div key={review.id} className="pb-8 border-b border-outline-variant last:border-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-bold">
                        {review.userName?.[0] || 'U'}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{review.userName || 'Guest'}</p>
                        <p className="text-xs text-on-surface-variant">{new Date(review.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-tertiary text-tertiary' : 'text-outline-variant'}`} />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-bold text-on-surface mb-2">{review.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed text-sm">
                    {review.comment}
                  </p>
                </div>
              ))}

              {(!hotel.reviews || hotel.reviews.length === 0) && (
                <div className="text-center py-12 bg-surface-container-low rounded-2xl border border-dashed border-outline-variant">
                  <p className="text-on-surface-variant italic">No reviews yet. Be the first to share your experience!</p>
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="animate-in fade-in slide-in-from-right-8 duration-700 delay-300 fill-mode-both">
          <Card className="sticky top-24 p-2 shadow-2xl shadow-primary/5 overflow-hidden">
            <div className="bg-primary/5 p-6 border-b border-primary/10">
              <span className="text-xs text-primary uppercase tracking-wider font-bold">Starts from</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-4xl font-bold text-primary">${selectedRoom?.pricePerNight || '---'}</span>
                <span className="text-on-surface-variant">/night</span>
              </div>
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-6 text-on-surface">Reserve your stay</h3>
              <form className="space-y-4" onSubmit={handleBooking}>
                {bookingError && <div className="p-3 text-sm text-error bg-error-container rounded-xl animate-shake">{bookingError}</div>}
                {bookingSuccess && <div className="p-3 text-sm text-on-tertiary-container bg-tertiary-container rounded-xl">Booking confirmed! Redirecting...</div>}
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Check-in</label>
                      <input 
                        type="date" 
                        required 
                        value={checkInDate} 
                        onChange={e => setCheckInDate(e.target.value)} 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 text-sm text-on-surface focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                        style={{colorScheme: 'dark'}} 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Check-out</label>
                      <input 
                        type="date" 
                        required 
                        value={checkOutDate} 
                        onChange={e => setCheckOutDate(e.target.value)} 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 text-sm text-on-surface focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" 
                        style={{colorScheme: 'dark'}} 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Select Room</label>
                    <select 
                      value={selectedRoomId} 
                      onChange={e => setSelectedRoomId(e.target.value)} 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-3 text-sm text-on-surface focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer"
                    >
                      {hotel.rooms?.map((room: any) => (
                        <option key={room.id} value={room.id}>
                          Room {room.roomNumber} - {room.roomType} (${room.pricePerNight}) - Max {room.maxOccupancy} Guests
                        </option>
                      ))}
                      {(!hotel.rooms || hotel.rooms.length === 0) && <option value="">No rooms available</option>}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="label-sm text-on-surface-variant uppercase tracking-widest ml-1">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
                      <select 
                        value={guests} 
                        onChange={e => setGuests(e.target.value)} 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-4 py-3 text-sm text-on-surface focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map(n => (
                          <option key={n} value={n.toString()}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {checkInDate && checkOutDate && selectedRoom && (
                    <div className="mt-8 pt-6 border-t border-outline-variant animate-in fade-in slide-in-from-top-4 duration-500">
                      <h4 className="text-sm font-bold text-on-surface mb-4">Reservation Summary</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-on-surface-variant">${selectedRoom.pricePerNight} x {Math.max(1, Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)))} nights</span>
                          <span className="text-on-surface font-medium">${selectedRoom.pricePerNight * Math.max(1, Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)))}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-on-surface-variant">Service fee</span>
                          <span className="text-on-surface font-medium">$45</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-on-surface-variant">Taxes</span>
                          <span className="text-on-surface font-medium">$25</span>
                        </div>
                        <div className="pt-3 border-t border-outline-variant flex justify-between items-end">
                          <span className="text-base font-bold text-on-surface">Total</span>
                          <span className="text-2xl font-bold text-primary">${(selectedRoom.pricePerNight * Math.max(1, Math.ceil((new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24)))) + 70}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    disabled={bookingLoading || !selectedRoomId || !checkInDate || !checkOutDate} 
                    className="w-full h-12 text-lg mt-8 bg-primary text-on-primary hover:bg-primary-fixed shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    {bookingLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                        <span>Confirming...</span>
                      </div>
                    ) : 'Confirm Reservation'}
                  </Button>
                  <p className="text-center text-[11px] text-on-surface-variant/60 mt-4 font-medium uppercase tracking-wider">You won't be charged yet</p>
                </div>
              </form>
            </CardContent>
          </Card>
      </div>
    </div>

      <div className="mt-20 border-t border-outline-variant pt-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">Recommended Stays</h2>
            <p className="text-on-surface-variant body-md mt-1">Discover more premium properties tailored for you.</p>
          </div>
          <Link href="/">
            <Button variant="ghost" className="text-primary font-bold">Explore All</Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <Card key={item} className="group overflow-hidden border-outline-variant hover:border-primary/30 transition-all shadow-sm hover:shadow-black/20">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-${[
                    '1542314831-c6a4d14faaf2',
                    '1566073771259-6a8506099945',
                    '1582719478250-c89cae4df85b',
                    '1520250497591-112f2f40a3f4'
                  ][item-1]}?auto=format&fit=crop&q=80&w=400`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  alt="Recommended"
                />
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-1 text-xs text-tertiary mb-1">
                  <Star className="h-3 w-3 fill-tertiary" />
                  <span className="font-bold">4.9</span>
                </div>
                <h4 className="font-bold text-on-surface text-sm mb-1 group-hover:text-primary transition-colors">Premium Resort {item}</h4>
                <p className="text-xs text-on-surface-variant mb-3 flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  PARIS, FRANCE
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-bold text-primary">$450</span>
                  <span className="text-[10px] text-on-surface-variant">/night</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}