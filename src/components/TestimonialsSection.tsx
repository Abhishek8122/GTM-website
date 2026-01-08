import React, { useState } from 'react';
import { Quote, Star, Play, X } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

// Sample data - In production, this would come from CMS
const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Contemporary Dance Student',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    rating: 5,
    text: 'Groove The Moves transformed my passion for dance into a lifelong journey. The instructors are incredibly supportive and talented!',
    type: 'text',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Hip-Hop Enthusiast',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 5,
    type: 'video',
    videoUrl: '/videos/testimonials/michael-chen.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Bollywood & Classical Dancer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    rating: 5,
    text: 'The variety of dance styles offered is amazing. Every class is thoughtfully designed and the choreography is top-notch!',
    type: 'text',
  },
  {
    id: 4,
    name: 'David Martinez',
    role: 'Ballet Student',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    rating: 5,
    type: 'video',
    videoUrl: '/videos/testimonials/david-martinez.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
  },
  {
    id: 5,
    name: 'Emily Thompson',
    role: 'Parent of Student',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
    rating: 5,
    text: 'My daughter has been attending for 3 years. The studio is professional and the staff genuinely cares about each student.',
    type: 'text',
  },
];

const TestimonialsSection = () => {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const handleVideoClick = (id: number) => {
    setPlayingVideo(id);
  };

  const closeVideo = () => {
    setPlayingVideo(null);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Quote className="w-16 h-16 mx-auto mb-6 text-primary" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            What Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dancers Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from our amazing community of dancers and their families
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  {/* Profile Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/50"
                    />
                    <div>
                      <h4 className="font-bold font-heading">{testimonial.name}</h4>
                      <p className="text-sm text-primary font-semibold">{testimonial.role}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>

                  {/* Content - Text or Video */}
                  {testimonial.type === 'text' ? (
                    <p className="text-muted-foreground italic text-sm leading-relaxed">
                      "{testimonial.text}"
                    </p>
                  ) : (
                    <div
                      className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => handleVideoClick(testimonial.id)}
                    >
                      <img
                        src={testimonial.thumbnail}
                        alt={`${testimonial.name} testimonial`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="text-primary-foreground ml-1" size={28} />
                        </div>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 text-white text-sm font-semibold">
                        Video Testimonial
                      </div>
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        {/* View All Link */}
        <div className="text-center mt-8">
          <a
            href="/testimonials"
            className="inline-block text-primary font-semibold hover:underline"
          >
            View All Testimonials →
          </a>
        </div>
      </div>

      {/* Video Modal */}
      {playingVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={closeVideo}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            onClick={closeVideo}
            aria-label="Close video"
          >
            <X className="text-white" size={24} />
          </button>

          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <video
              controls
              autoPlay
              className="w-full rounded-lg"
              src={testimonials.find((t) => t.id === playingVideo)?.videoUrl}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialsSection;
