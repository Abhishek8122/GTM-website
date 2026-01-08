import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

// Sample data - In production, this would come from CMS
const eventsData = [
  {
    id: 1,
    title: 'Summer Dance Workshop 2024',
    description: 'Intensive 5-day workshop covering Hip-Hop, Contemporary, and Jazz. Perfect for intermediate to advanced dancers looking to elevate their skills.',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
    date: '2024-06-15',
    time: '10:00 AM - 5:00 PM',
    location: 'Main Studio, Downtown',
    status: 'upcoming',
    category: 'Workshop',
  },
  {
    id: 2,
    title: 'Annual Dance Competition',
    description: 'Showcase your talent in our annual competition featuring multiple categories and age groups. Open to all dance styles.',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    date: '2024-08-20',
    time: '2:00 PM - 8:00 PM',
    location: 'Grand Theater',
    status: 'upcoming',
    category: 'Competition',
  },
  {
    id: 3,
    title: 'Bollywood Fusion Night',
    description: 'Experience the vibrant energy of Bollywood dance in this special performance and social dance event.',
    image: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
    date: '2024-05-10',
    time: '7:00 PM - 10:00 PM',
    location: 'Community Hall',
    status: 'ongoing',
    category: 'Performance',
  },
  {
    id: 4,
    title: 'Spring Recital 2024',
    description: 'Our students showcase their progress and talent in this beautiful spring recital featuring all age groups and dance styles.',
    image: 'https://images.unsplash.com/photo-1518292924-ac0c1924b4e2?w=800&q=80',
    date: '2024-03-25',
    time: '6:00 PM - 9:00 PM',
    location: 'Main Studio Auditorium',
    status: 'past',
    category: 'Recital',
  },
  {
    id: 5,
    title: 'Contemporary Masterclass',
    description: 'Learn from renowned choreographer specializing in contemporary dance. Limited spots available.',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
    date: '2024-02-14',
    time: '3:00 PM - 6:00 PM',
    location: 'Studio B',
    status: 'past',
    category: 'Masterclass',
  },
  {
    id: 6,
    title: 'Holiday Dance Gala',
    description: 'Celebrate the season with performances, games, and festive dance activities for the whole family.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    date: '2023-12-20',
    time: '5:00 PM - 9:00 PM',
    location: 'Main Studio',
    status: 'past',
    category: 'Performance',
  },
];

const EventsContent = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const statuses = [
    { value: 'all', label: 'All Events' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'past', label: 'Past Events' },
  ];

  const filteredEvents =
    selectedStatus === 'all'
      ? eventsData
      : eventsData.filter((e) => e.status === selectedStatus);

  const getStatusBadge = (status: string) => {
    const badges = {
      upcoming: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
      ongoing: 'bg-green-500/10 text-green-500 border-green-500/30',
      past: 'bg-gray-500/10 text-gray-500 border-gray-500/30',
    };
    return badges[status as keyof typeof badges] || '';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Calendar className="w-20 h-20 mx-auto mb-6 text-blue-500 animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Dance <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Events</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Join us for workshops, competitions, performances, and unforgettable dance experiences
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-4 flex-wrap">
            {statuses.map((status) => (
              <button
                key={status.value}
                onClick={() => setSelectedStatus(status.value)}
                className={`px-6 py-2 rounded-lg font-button font-semibold transition-all ${
                  selectedStatus === status.value
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-muted text-muted-foreground hover:bg-accent'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-20">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-xl text-muted-foreground">No events found.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <div
                  key={event.id}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-10"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationDuration: '600ms',
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Status Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold border ${getStatusBadge(event.status)} backdrop-blur-sm`}>
                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                      {event.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 font-heading group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar size={16} className="text-primary" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock size={16} className="text-primary" />
                        <span>{event.time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin size={16} className="text-primary" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    {event.status === 'upcoming' && (
                      <button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 rounded-lg font-button font-semibold transition-all hover:scale-105">
                        Register Now
                      </button>
                    )}

                    {event.status === 'ongoing' && (
                      <button className="mt-4 w-full bg-green-500 text-white hover:bg-green-600 py-2 rounded-lg font-button font-semibold transition-all hover:scale-105">
                        Join Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-pink-500/10">
        <div className="container mx-auto px-4 text-center">
          <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h2 className="text-4xl font-bold mb-4 font-heading">Don't Miss Out!</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stay updated on upcoming events and be the first to register for our exciting workshops and performances.
          </p>
          <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105">
            Subscribe to Updates
          </button>
        </div>
      </section>
    </div>
  );
};

export default EventsContent;
