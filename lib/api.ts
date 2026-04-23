const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export function getAuthToken() {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || data.message || 'API Error');
  }
  return data;
}

export const api = {
  // Auth
  login: (data: any) => fetchAPI('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  signup: (data: any) => fetchAPI('/auth/signup', { method: 'POST', body: JSON.stringify(data) }),
  
  // Hotels
  getHotels: (params?: any) => {
    const query = params ? '?' + new URLSearchParams(Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v != null && v !== '')
    )).toString() : '';
    return fetchAPI(`/hotels${query}`);
  },
  getHotel: (id: string) => fetchAPI(`/hotels/${id}`),
  createHotel: (data: any) => fetchAPI('/hotels', { method: 'POST', body: JSON.stringify(data) }),
  createRoom: (hotelId: string, data: any) => fetchAPI(`/hotels/${hotelId}/rooms`, { method: 'POST', body: JSON.stringify(data) }),
  
  // Bookings
  createBooking: (data: any) => fetchAPI('/bookings', { method: 'POST', body: JSON.stringify(data) }),
  getBookings: () => fetchAPI('/bookings'),
  cancelBooking: (id: string) => fetchAPI(`/bookings/${id}/cancel`, { method: 'PUT' }),
  
  // Reviews
  createReview: (data: any) => fetchAPI('/reviews', { method: 'POST', body: JSON.stringify(data) }),
};
