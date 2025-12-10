'use client';

import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Alex Johnson',
    role: 'Tech Enthusiast',
    content:
      "I've met amazing people through tech meetups I would have never attended alone. This platform changed how I socialize!",
    rating: 5,
    avatar: 'AJ',
  },
  {
    name: 'Sarah Miller',
    role: 'Frequent Traveler',
    content:
      'As someone who travels frequently, EventHub helps me find local activities and make friends wherever I go.',
    rating: 5,
    avatar: 'SM',
  },
  {
    name: 'David Chen',
    role: 'Event Host',
    content:
      'Hosting events has never been easier. The platform handles everything from payments to participant management.',
    rating: 5,
    avatar: 'DC',
  },
];

export default function Testimonials() {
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
            <span className="text-white">What Our</span>{' '}
            <span className="text-gradient">Community Says</span>
          </motion.h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied users who found their perfect event
            companions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="glass-dark rounded-2xl p-8 h-full">
                <Quote className="w-12 h-12 text-primary-500/20 mb-6" />

                <p className="text-gray-300 text-lg mb-6 italic">
                  &quot;{testimonial.content}&quot;
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                    <span className="text-lg font-bold text-white">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-500 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
