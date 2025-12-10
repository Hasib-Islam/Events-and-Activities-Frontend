'use client';

import { Button } from '@/components/ui/Button';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { useAuth } from '@/contexts/AuthContext';
import {
  Calendar,
  Home,
  LogOut,
  Menu,
  PlusCircle,
  Shield,
  Users,
  X,
} from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="sticky top-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-dark-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              EventHub
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800"
            >
              <Home className="w-4 h-4" />
              Home
            </Link>
            <Link
              href="/events"
              className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800"
            >
              <Calendar className="w-4 h-4" />
              Events
            </Link>

            {isAuthenticated && user?.role === 'HOST' && (
              <Link
                href="/events/create"
                className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800"
              >
                <PlusCircle className="w-4 h-4" />
                Create Event
              </Link>
            )}

            {isAuthenticated && user?.role === 'ADMIN' && (
              <div className="relative group">
                <button className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800">
                  <Shield className="w-4 h-4" />
                  Admin
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div className="absolute left-0 mt-2 w-56 bg-dark-800 border border-dark-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/admin"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/admin/users"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Users
                    </Link>
                    <Link
                      href="/admin/events"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Manage Events
                    </Link>
                    <Link
                      href="/admin/stats"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Statistics
                    </Link>
                    <Link
                      href="/admin/settings"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-700"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Settings
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" className="flex items-center gap-2">
                    <ImageWithFallback
                      src={user?.avatar}
                      alt={user?.name || 'User'}
                      width={24}
                      height={24}
                      className="rounded-full"
                      fallbackSrc="/default-avatar.png"
                    />
                    <span className="hidden md:inline">{user?.name}</span>
                  </Button>
                </Link>
                <Button variant="ghost" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/register">
                  <Button variant="primary">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-dark-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-dark-800">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <Link
                href="/events"
                className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                onClick={() => setIsMenuOpen(false)}
              >
                <Calendar className="w-4 h-4" />
                Events
              </Link>

              {isAuthenticated && user?.role === 'HOST' && (
                <Link
                  href="/events/create"
                  className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <PlusCircle className="w-4 h-4" />
                  Create Event
                </Link>
              )}

              {isAuthenticated && user?.role === 'ADMIN' && (
                <>
                  <Link
                    href="/admin"
                    className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Shield className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                  <Link
                    href="/admin/users"
                    className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Users className="w-4 h-4" />
                    Manage Users
                  </Link>
                  <Link
                    href="/admin/events"
                    className="text-gray-300 hover:text-white py-2 flex items-center gap-2 px-4 rounded-lg hover:bg-dark-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Calendar className="w-4 h-4" />
                    Manage Events
                  </Link>
                </>
              )}

              <div className="pt-4 border-t border-dark-800 space-y-3 px-4">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-3 mb-4">
                      <ImageWithFallback
                        src={user?.avatar}
                        alt={user?.name || 'User'}
                        width={40}
                        height={40}
                        className="rounded-full"
                        fallbackSrc="/default-avatar.png"
                      />
                      <div>
                        <p className="font-medium text-white">{user?.name}</p>
                        <p className="text-sm text-gray-400">{user?.email}</p>
                        {user?.role === 'ADMIN' && (
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-primary-500/20 text-primary-400">
                            ADMIN
                          </span>
                        )}
                      </div>
                    </div>
                    <Link
                      href="/dashboard"
                      className="block text-gray-300 hover:text-white py-2 rounded-lg hover:bg-dark-800 px-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      className="block text-gray-300 hover:text-white py-2 rounded-lg hover:bg-dark-800 px-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      My Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="w-full text-left text-red-400 hover:text-red-300 py-2 flex items-center gap-2 rounded-lg hover:bg-dark-800 px-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="block text-gray-300 hover:text-white py-2 rounded-lg hover:bg-dark-800 px-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="block text-gray-300 hover:text-white py-2 rounded-lg hover:bg-dark-800 px-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
