import React from 'react';
import { Music, Zap, Heart, Users, Star, Sparkles } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

const ServicesContent = () => {
  const services = [
    {
      icon: Music,
      title: 'Contemporary Dance',
      description: 'Express yourself through fluid movements and emotional storytelling. Perfect for dancers seeking artistic expression.',
      image: 'https://images.unsplash.com/photo-1518292924-ac0c1924b4e2?w=800&q=80',
      features: ['Technique Training', 'Improvisation', 'Performance Preparation'],
      gradient: 'from-blue-500/20 to-purple-500/20',
    },
    {
      icon: Zap,
      title: 'Hip-Hop Dance',
      description: 'Master urban dance styles with high-energy movements, breaking, and freestyle. Build confidence and rhythm.',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
      features: ['Street Styles', 'Breaking', 'Choreography'],
      gradient: 'from-orange-500/20 to-red-500/20',
    },
    {
      icon: Heart,
      title: 'Ballet',
      description: 'Learn classical ballet technique with focus on grace, strength, and precision. Foundation for all dance forms.',
      image: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
      features: ['Classical Technique', 'Pointe Work', 'Repertoire'],
      gradient: 'from-pink-500/20 to-rose-500/20',
    },
    {
      icon: Sparkles,
      title: 'Bollywood Dance',
      description: 'Experience the vibrant energy of Indian cinema through expressive movements and dynamic choreography.',
      image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
      features: ['Film Choreography', 'Folk Fusion', 'Expression'],
      gradient: 'from-yellow-500/20 to-orange-500/20',
    },
    {
      icon: Users,
      title: 'Jazz Dance',
      description: 'Energetic and fun style combining technical skills with performance quality. Great for building showmanship.',
      image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
      features: ['Jazz Technique', 'Musical Theater', 'Performance'],
      gradient: 'from-green-500/20 to-teal-500/20',
    },
    {
      icon: Star,
      title: 'Latin Dance',
      description: 'Learn passionate and rhythmic Latin dances including Salsa, Bachata, and more. Social and competitive styles.',
      image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
      features: ['Salsa', 'Bachata', 'Partner Work'],
      gradient: 'from-red-500/20 to-pink-500/20',
    },
  ];

  const additionalServices = [
    {
      title: 'Private Lessons',
      description: 'One-on-one instruction tailored to your goals and skill level.',
      icon: '👤',
    },
    {
      title: 'Group Classes',
      description: 'Learn with friends in our energetic group class environment.',
      icon: '👥',
    },
    {
      title: 'Competition Training',
      description: 'Specialized coaching for dancers competing at regional and national levels.',
      icon: '🏆',
    },
    {
      title: 'Choreography Services',
      description: 'Custom choreography for performances, competitions, and special events.',
      icon: '✨',
    },
    {
      title: 'Wedding Dance',
      description: 'Make your special day memorable with professionally choreographed routines.',
      icon: '💒',
    },
    {
      title: 'Fitness Dance',
      description: 'Stay fit while having fun with our dance fitness programs.',
      icon: '💪',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Sparkles className="w-20 h-20 mx-auto mb-6 text-primary animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Discover a diverse range of dance styles and training programs designed for all levels
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Dance Styles We Offer
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From classical to contemporary, explore our comprehensive dance programs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-10"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationDuration: '600ms',
                  }}
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Icon Badge */}
                    <div className="absolute top-4 left-4 w-12 h-12 bg-primary/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Icon className="text-primary-foreground" size={24} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-6">
                    <h3 className="text-2xl font-bold mb-3 font-heading group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 rounded-lg font-button font-semibold transition-all hover:scale-105">
                      Learn More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Additional Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Specialized programs and personalized training options
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={service.title}
                className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-10"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationDuration: '600ms',
                }}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2 font-heading">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Ready to Start Your Dance Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join our community of passionate dancers and experience the joy of movement
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href={`${baseUrl}/join`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              View Classes & Join
            </a>
            <a
              href={`${baseUrl}/contact`}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesContent;
