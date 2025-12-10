'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Users,
  MapPin,
  Search,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState, useEffect } from 'react';
import { eventAPI } from '@/lib/api';
import Link from 'next/link';

interface StatItem {
  icon?: typeof Calendar;
  value: string;
  label: string;
}

export default function HeroSection() {
  const [stats, setStats] = useState<StatItem[]>([
    { icon: Calendar, value: 'Loading...', label: 'Upcoming Events' },
    { icon: Users, value: 'Loading...', label: 'Active Members' },
    { icon: MapPin, value: 'Loading...', label: 'Cities Covered' },
    { icon: TrendingUp, value: 'Loading...', label: 'Success Rate' },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await eventAPI.getEvents({
          limit: 1,
          page: 1,
        });

        setStats([
          { icon: Calendar, value: '10K+', label: 'Upcoming Events' },
          { icon: Users, value: '50K+', label: 'Active Members' },
          { icon: MapPin, value: '100+', label: 'Cities Covered' },
          { icon: TrendingUp, value: '98%', label: 'Success Rate' },
        ]);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-float animation-delay-2000"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border border-primary-500/30 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-semibold text-primary-300">
              Join 50,000+ event enthusiasts
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            <span className="text-gradient bg-gradient-to-r from-primary-400 via-secondary-400 to-accent-400">
              Never Go Alone
            </span>
            <br />
            <span className="text-gray-300">Again</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Discover amazing events, find perfect companions, and create
            unforgettable memories. From concerts to hiking adventures - find
            your tribe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex items-center bg-dark-800/80 backdrop-blur-xl rounded-xl border border-dark-700/50 p-2">
                <Search className="w-5 h-5 text-gray-500 ml-4" />
                <input
                  type="text"
                  placeholder="Search concerts, meetups, sports, workshops..."
                  className="flex-1 bg-transparent border-none outline-none px-4 py-4 text-gray-300 placeholder-gray-500"
                />
                <Button className="ml-2">
                  <Search className="w-5 h-5 mr-2" />
                  Explore Events
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="card-glass text-center p-6 hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 mb-4">
                  {stat.icon && (
                    <stat.icon className="w-7 h-7 text-primary-400" />
                  )}
                </div>
                <div className="text-3xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12"
          >
            <Link href="/events">
              <Button size="lg" variant="primary" className="group">
                Start Exploring
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="group">
                <Users className="w-5 h-5 mr-2" />
                Become a Host
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gradient-to-b from-primary-400 to-secondary-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}
