'use client';

import {
  Search,
  Users,
  Calendar,
  CheckCircle,
  Rocket,
  Target,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
  {
    icon: Search,
    title: 'Discover Events',
    description:
      'Browse through thousands of events in your area or explore new interests.',
    color: 'from-blue-500 to-cyan-500',
    details: [
      'Advanced search filters',
      'Personalized recommendations',
      'Event categories',
    ],
  },
  {
    icon: Users,
    title: 'Find Companions',
    description:
      'Connect with like-minded people who share your interests and passion.',
    color: 'from-purple-500 to-pink-500',
    details: [
      'Profile matching',
      'Interest-based matching',
      'Safe & verified users',
    ],
  },
  {
    icon: Calendar,
    title: 'Book & Confirm',
    description: 'Secure your spot with easy booking and instant confirmation.',
    color: 'from-green-500 to-emerald-500',
    details: ['One-click booking', 'Secure payments', 'Instant confirmation'],
  },
  {
    icon: CheckCircle,
    title: 'Create Memories',
    description:
      'Attend amazing events and build lasting friendships and memories.',
    color: 'from-orange-500 to-red-500',
    details: ['Post-event reviews', 'Photo sharing', 'Community building'],
  },
];

const features = [
  {
    icon: Rocket,
    title: 'Fast Matching',
    description:
      'Find event companions in minutes with our smart matching algorithm.',
    color: 'bg-blue-500/20',
  },
  {
    icon: Target,
    title: 'Verified Users',
    description:
      'All users are verified to ensure a safe and trustworthy community.',
    color: 'bg-green-500/20',
  },
  {
    icon: Zap,
    title: 'Easy Payments',
    description:
      'Secure payment processing with multiple payment options available.',
    color: 'bg-purple-500/20',
  },
];

export default function HowItWorks() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-4">
              <span className="text-sm font-semibold text-blue-400">
                How It Works
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Your Journey to</span>{' '}
              <span className="text-gradient">Amazing Experiences</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Join the community in four simple steps. Whether you&apos;re
              looking for adventure, connection, or new experiences, we&apos;ve
              made it easy and safe.
            </p>
          </motion.div>
        </div>

        <div ref={ref} className="relative mb-20">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-orange-500/20 -translate-y-1/2"></div>
          <div className="lg:hidden absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500/20 via-purple-500/20 to-orange-500/20 -translate-x-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="absolute -top-4 -right-4 lg:top-0 lg:-right-4 w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center border-4 border-dark-900">
                    <span className="text-sm font-bold text-white">
                      {index + 1}
                    </span>
                  </div>

                  <div
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} border-2 border-white/10 mb-6 relative z-10 shadow-xl`}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </div>

                  <div className="glass-dark rounded-2xl p-6 pt-10">
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{step.description}</p>

                    <div className="space-y-2">
                      {step.details.map((detail, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span className="text-gray-300">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass-dark rounded-2xl p-6 border border-dark-700 hover:border-primary-500/30 transition-all duration-300">
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-dark rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-secondary-500/5 to-accent-500/5"></div>
          <div className="relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {
                  value: '10K+',
                  label: 'Events Created',
                  color: 'text-blue-400',
                },
                {
                  value: '50K+',
                  label: 'Happy Members',
                  color: 'text-green-400',
                },
                {
                  value: '98%',
                  label: 'Success Rate',
                  color: 'text-purple-400',
                },
                { value: '24/7', label: 'Support', color: 'text-orange-400' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
