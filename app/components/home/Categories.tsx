'use client';

import {
  Music,
  Dumbbell,
  Palette,
  Coffee,
  Cpu,
  Briefcase,
  Heart,
  Plane,
  GraduationCap,
  Gamepad2,
  Users,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const categories = [
  {
    icon: Music,
    label: 'Music & Concerts',
    color: 'from-purple-500 to-pink-500',
    count: 234,
  },
  {
    icon: Dumbbell,
    label: 'Sports & Fitness',
    color: 'from-blue-500 to-cyan-500',
    count: 189,
  },
  {
    icon: Palette,
    label: 'Arts & Culture',
    color: 'from-orange-500 to-red-500',
    count: 156,
  },
  {
    icon: Coffee,
    label: 'Food & Drink',
    color: 'from-yellow-500 to-orange-500',
    count: 278,
  },
  {
    icon: Cpu,
    label: 'Technology',
    color: 'from-green-500 to-emerald-500',
    count: 145,
  },
  {
    icon: Briefcase,
    label: 'Business & Networking',
    color: 'from-indigo-500 to-blue-500',
    count: 112,
  },
  {
    icon: Heart,
    label: 'Health & Wellness',
    color: 'from-pink-500 to-rose-500',
    count: 167,
  },
  {
    icon: Plane,
    label: 'Travel & Outdoor',
    color: 'from-teal-500 to-cyan-500',
    count: 198,
  },
  {
    icon: GraduationCap,
    label: 'Education & Workshops',
    color: 'from-amber-500 to-yellow-500',
    count: 134,
  },
  {
    icon: Gamepad2,
    label: 'Games & Entertainment',
    color: 'from-violet-500 to-purple-500',
    count: 89,
  },
  {
    icon: Users,
    label: 'Community & Social',
    color: 'from-sky-500 to-blue-500',
    count: 256,
  },
  {
    icon: Sparkles,
    label: 'Other',
    color: 'from-gray-500 to-slate-500',
    count: 67,
  },
];

export default function Categories() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            <span className="text-gradient">Explore</span>{' '}
            <span className="text-white">Categories</span>
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Find events that match your interests across 12+ categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <Link
                href={`/events?category=${encodeURIComponent(category.label)}`}
              >
                <div className="glass-dark rounded-xl p-6 text-center group cursor-pointer border border-dark-700 hover:border-primary-500/50 transition-all duration-300">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <category.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">
                    {category.label}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {category.count} events
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
