import React from 'react';
import { Trophy, Calendar, Sparkles } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

const FeaturedSections = () => {
  const features = [
    {
      icon: Trophy,
      title: 'Achievements',
      description: 'Celebrating our dancers\' victories and milestones in competitions across the globe',
      href: `${baseUrl}/achievements`,
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      icon: Calendar,
      title: 'Events',
      description: 'Join us for workshops, performances, and unforgettable dance experiences',
      href: `${baseUrl}/events`,
      gradient: 'from-blue-500/20 to-purple-500/20',
    },
    {
      icon: Sparkles,
      title: 'Services',
      description: 'Explore our diverse range of dance styles and training programs',
      href: `${baseUrl}/services`,
      gradient: 'from-pink-500/20 to-red-500/20',
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            Discover Our Studio
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore what makes Groove The Moves the ultimate destination for dance enthusiasts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <a
                key={feature.title}
                href={feature.href}
                className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                    <Icon className="text-primary" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 font-heading group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {feature.description}
                  </p>
                  
                  <div className="mt-6 flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                    Explore <span className="ml-2">→</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* About Preview Section */}
        <div className="mt-20 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-3xl p-8 md:p-12 border border-border">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
                About Our Studio
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Groove The Moves is more than just a dance studio—it's a community where passion, creativity, and dedication come together. With years of experience and a team of professional instructors, we help dancers of all levels achieve their dreams.
              </p>
              <a
                href={`${baseUrl}/about`}
                className="inline-block bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-button font-semibold transition-all hover:scale-105"
              >
                Read Our Story
              </a>
            </div>
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles size={120} className="text-primary/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSections;
