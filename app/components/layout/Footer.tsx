'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Heart,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Phone,
  ChevronRight,
  Send,
  Shield,
  Award,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { motion } from 'framer-motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const footerLinks = {
    Explore: [
      { label: 'All Events', href: '/events' },
      { label: 'Popular Events', href: '/events?sort=popular' },
      { label: 'Free Events', href: '/events?price=free' },
      { label: 'Near Me', href: '/events?near=me' },
      { label: 'Virtual Events', href: '/events?type=virtual' },
    ],
    Hosting: [
      { label: 'Become a Host', href: '/host' },
      { label: 'Host Resources', href: '/host/resources' },
      { label: 'Pricing', href: '/host/pricing' },
      { label: 'Safety Guidelines', href: '/safety/hosts' },
      { label: 'Success Stories', href: '/host/success' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
    Support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Safety Center', href: '/safety' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Community Guidelines', href: '/guidelines' },
      { label: 'Report Issue', href: '/report' },
    ],
  };

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      href: '#',
      label: 'Facebook',
      color: 'hover:bg-blue-600',
    },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:bg-sky-500' },
    {
      icon: Instagram,
      href: '#',
      label: 'Instagram',
      color: 'hover:bg-pink-600',
    },
    {
      icon: Linkedin,
      href: '#',
      label: 'LinkedIn',
      color: 'hover:bg-blue-700',
    },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:bg-red-600' },
  ];

  const trustBadges = [
    { icon: Shield, label: 'SSL Secured', description: '256-bit encryption' },
    { icon: Award, label: 'Trusted Platform', description: 'Verified reviews' },
    {
      icon: Users,
      label: 'Safe Community',
      description: '100% verified users',
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative mt-20 border-t border-dark-800/50 bg-dark-950/80 backdrop-blur-xl">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent"></div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
                <Calendar className="w-8 h-8 text-primary-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                  EventHub
                </h2>
                <p className="text-sm text-gray-500">
                  Connect Through Experiences
                </p>
              </div>
            </Link>

            <p className="text-gray-400 mb-6 max-w-md">
              We&apos;re on a mission to connect people through amazing
              experiences. Join our community of 50,000+ event enthusiasts
              across 100+ cities worldwide.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-800/50 border border-dark-700"
                >
                  <badge.icon className="w-4 h-4 text-primary-400" />
                  <div>
                    <div className="text-xs font-medium text-white">
                      {badge.label}
                    </div>
                    <div className="text-xs text-gray-500">
                      {badge.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-dark rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-3">
                Stay Updated
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                Get weekly event recommendations and community news
              </p>

              {subscribed ? (
                <div className="text-center py-4">
                  <div className="inline-flex items-center gap-2 text-green-400 mb-2">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Send className="w-3 h-3" />
                    </div>
                    <span className="font-medium">
                      Subscribed Successfully!
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Thank you for subscribing to our newsletter.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      leftIcon={<Mail className="w-5 h-5" />}
                      className="flex-1"
                      required
                    />
                    <Button type="submit" variant="primary">
                      Subscribe
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    By subscribing, you agree to our Privacy Policy and consent
                    to receive updates.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  {category}
                  <ChevronRight className="w-4 h-4 text-primary-400" />
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
                      >
                        <div className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-primary-500 transition-colors"></div>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-dark-800/50">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary-400" />
            <div>
              <div className="text-sm font-medium text-white">Location</div>
              <div className="text-sm text-gray-400">100+ cities worldwide</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-primary-400" />
            <div>
              <div className="text-sm font-medium text-white">Support</div>
              <div className="text-sm text-gray-400">24/7 customer support</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-white">Follow Us:</span>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className={`w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-800/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} EventHub. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                Made with{' '}
                <Heart className="w-4 h-4 text-red-500 fill-current" /> for
                event lovers worldwide
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-500 text-sm">
                Currently serving 100+ cities across 20+ countries
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Version 2.0 • Last updated today
              </p>
            </div>
          </div>
        </div>

        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -3 }}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg z-40"
          aria-label="Back to top"
        >
          <ChevronRight className="w-6 h-6 text-white rotate-270" />
        </motion.button>
      </div>
    </footer>
  );
}
