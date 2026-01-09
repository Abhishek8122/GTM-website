import React from 'react';
import { Clock, DollarSign, Users, Calendar, MessageCircle, Phone } from 'lucide-react';

// Sample data - In production, this would come from CMS
const batches = [
  {
    id: 1,
    name: 'Kids Beginner Batch',
    timing: 'Mon, Wed, Fri - 4:00 PM - 5:00 PM',
    fee: '₹1200/month',
    description: 'A fun introduction to dance focusing on basic steps, rhythm, and coordination.',
    image: '../../public/images/GTM-8.png',
    ageGroup: '3 - 6 years',
    level: 'Beginner to Intermediate',
    capacity: '20 students',
  },
  {
    id: 2,
    name: 'Kids Intermediate Batch',
    timing: 'Tue, Thu, Sat - 5:30 PM - 6:30 PM',
    fee: '₹1250/month',
    description: 'Building confidence and technique as young dancers grow in skill and expression.',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
    ageGroup: '6 - 10 years',
    level: 'Intermediate to Advanced',
    capacity: '20 students',
  },
  {
    id: 3,
    name: 'Junior Beginner Batch',
    timing: 'Mon, Wed - 7:00 PM - 8:30 PM',
    fee: '₹1300/month',
    description: 'A friendly starting point for juniors to learn foundations and enjoy dancing.',
    image: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
    ageGroup: '10 - 15 years',
    level: 'Beginner to Intermediate',
    capacity: '20 students',
  },
  {
    id: 4,
    name: 'Junior Intermediate Batch',
    timing: 'Tue, Thu - 6:00 PM - 7:00 PM',
    fee: '₹1400/month',
    description: 'Enhancing style, strength, and performance with structured training.',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
    ageGroup: 'All Ages',
    level: 'Intermediate to Advanced',
    capacity: '20 students',
  },
  {
    id: 5,
    name: 'Senior Beginner Batch',
    timing: 'Sat, Sun - 3:00 PM - 4:30 PM',
    fee: '₹1500/month',
    description: 'Start your dance journey with easy steps, guidance, and confidence-building moves.',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
    ageGroup: 'All Ages',
    level: 'Beginner to Intermediate',
    capacity: '20 students',
  },
  {
    id: 6,
    name: 'Senior Intermediate Batch',
    timing: 'Tue, Thu, Sat - 7:00 PM - 9:00 PM',
    fee: '₹1600/month',
    description: 'Refine technique, musicality, and stage presence with advanced practice.',
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    ageGroup: 'All Ages',
    level: 'Intermediate to Advanced',
    capacity: '20 students',
  },
    {
    id: 7,
    name: 'Fitness Batch',
    timing: 'Tue, Thu, Sat - 7:00 PM - 9:00 PM',
    fee: '₹1800/month',
    description: 'High-energy dance workouts that make staying fit fun and motivating.',
    image: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
    ageGroup: 'All Ages',
    level: 'Beginner friendly',
    capacity: '20 students',
  },
];

const JoinContent = () => {
  const handleWhatsAppClick = (batchName: string) => {
    const message = encodeURIComponent(`Hi! I'm interested in joining the ${batchName} batch at Groove The Moves. Can you provide more details?`);
    window.open(`https://wa.me/7559983633?text=${message}`, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = 'tel:+917559983633';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Users className="w-20 h-20 mx-auto mb-6 text-primary animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Join <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Groove The Moves</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Find the perfect batch for your dance journey. All levels welcome!
            </p>
          </div>
        </div>
      </section>

      {/* Batches Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Dance Batches
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from our diverse range of classes designed for different age groups and skill levels
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {batches.map((batch, index) => (
              <div
                key={batch.id}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-10"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationDuration: '600ms',
                }}
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src={batch.image}
                    alt={batch.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white font-heading mb-1">{batch.name}</h3>
                    <div className="flex items-center gap-2 text-white/90 text-sm">
                      <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded">{batch.level}</span>
                      <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded">{batch.ageGroup}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-muted-foreground mb-6">
                    {batch.description}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-start gap-2">
                      <Clock size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Timing</div>
                        <div className="text-sm font-semibold">{batch.timing}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <DollarSign size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Fee</div>
                        <div className="text-sm font-semibold">{batch.fee}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Users size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Capacity</div>
                        <div className="text-sm font-semibold">{batch.capacity}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Age Group</div>
                        <div className="text-sm font-semibold">{batch.ageGroup}</div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleWhatsAppClick(batch.name)}
                      className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white hover:bg-green-600 py-3 rounded-lg font-button font-semibold transition-all hover:scale-105"
                    >
                      <MessageCircle size={18} />
                      WhatsApp
                    </button>
                    <button
                      onClick={handleCallClick}
                      className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-button font-semibold transition-all hover:scale-105"
                    >
                      <Phone size={18} />
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Why Join Groove The Moves?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: '👨‍🏫',
                title: 'Expert Instructors',
                description: 'Learn from professional dancers with years of experience and competitive achievements',
              },
              {
                icon: '🏢',
                title: 'World-Class Facility',
                description: 'State-of-the-art studios with professional flooring, mirrors, and sound systems',
              },
              {
                icon: '👥',
                title: 'Vibrant Community',
                description: 'Join a supportive family of dancers who share your passion and encourage growth',
              },
              {
                icon: '🏆',
                title: 'Competition Opportunities',
                description: 'Participate in regional and national competitions with our competition teams',
              },
              {
                icon: '📅',
                title: 'Flexible Scheduling',
                description: 'Multiple batch timings to fit your schedule, with options for makeup classes',
              },
              {
                icon: '🎯',
                title: 'Personalized Attention',
                description: 'Small class sizes ensure every student receives individual guidance and feedback',
              },
            ].map((benefit) => (
              <div key={benefit.title} className="text-center p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2 font-heading">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Ready to Start Dancing?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions? Our team is here to help you find the perfect batch and answer all your queries.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => handleWhatsAppClick('General Inquiry')}
              className="flex items-center gap-2 bg-green-500 text-white hover:bg-green-600 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </button>
            <button
              onClick={handleCallClick}
              className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              <Phone size={20} />
              Call Us Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinContent;
