'use client';

import { Users, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-secondary-500/20 to-accent-500/20"></div>

          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

          <div className="relative z-10 py-16 px-8 text-center">
            <Calendar className="w-20 h-20 text-primary-400 mx-auto mb-6" />

            <h2 className="text-5xl font-bold text-white mb-6">
              Ready to Create{' '}
              <span className="text-gradient">Unforgettable Memories?</span>
            </h2>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
              Join our community of 50,000+ event enthusiasts. Whether you want
              to attend amazing events or host your own, we&apos;ve got you
              covered.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  variant="gradient"
                  className="group"
                  rightIcon={
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  }
                >
                  Get Started Free
                </Button>
              </Link>

              <Link href="/events">
                <Button
                  size="lg"
                  variant="outline"
                  leftIcon={<Users className="w-5 h-5" />}
                >
                  Explore Events
                </Button>
              </Link>
            </div>

            <p className="text-gray-400 mt-8 text-sm">
              No credit card required • Cancel anytime • 24/7 support
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
