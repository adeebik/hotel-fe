"use client"

import Link from 'next/link'
import { Button } from './Button'
import { useAuth } from '@/lib/AuthContext'
import { User, Bell, LogOut, Menu } from 'lucide-react'

export function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-outline-variant bg-surface-container-lowest/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="text-on-primary font-black text-lg">E</span>
            </div>
            <span className="text-xl font-black tracking-tighter text-on-surface">EliteStay</span>
          </Link>
          <div className="hidden md:flex gap-8">
            <Link href="/" className="text-xs font-bold uppercase tracking-widest text-on-surface hover:text-primary transition-all">Properties</Link>
            {user && (
              <>
                <Link href="/bookings" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-all">My Bookings</Link>
                {user.role === 'owner' && (
                  <Link href="/owner/hotels" className="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-all">Dashboard</Link>
                )}
              </>
            )}
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-6">
              <button className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded-full transition-all relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-surface-container-lowest"></span>
              </button>
              
              <div className="flex items-center gap-1 p-1 pr-4 bg-surface-container rounded-full border border-outline-variant hover:border-primary/30 transition-all cursor-pointer group">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/10">
                  <User className="h-4 w-4" />
                </div>
                <div className="flex flex-col ml-2 mr-3">
                  <span className="text-sm font-bold text-on-surface leading-none">{user.name || 'Alex'}</span>
                </div>
                <div className="px-2 py-1 bg-primary/20 rounded-full border border-primary/20">
                  <span className="text-[10px] font-black uppercase tracking-tighter text-primary">{user.role || 'CUSTOMER'}</span>
                </div>
              </div>

              <button 
                onClick={logout}
                className="flex items-center gap-2 text-sm font-bold text-on-surface-variant hover:text-error transition-all ml-2"
              >
                <span>Logout</span>
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" size="sm" className="font-bold">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button variant="primary" size="sm" className="font-bold px-6">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>

        <div className="md:hidden">
          <Button variant="ghost" size="sm" className="px-2">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
