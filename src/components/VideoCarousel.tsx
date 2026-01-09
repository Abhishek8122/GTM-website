import React from 'react';
import { Instagram, Youtube } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

const VideoCarousel = () => {
  // Sample videos - In production, these would come from CMS
  const videos = [
    {
      id: 1,
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80',
      title: 'Premavathi',
      url: 'https://www.instagram.com/reel/DSCta5Mk8Hv/?igsh=b3djNnB4dXRnYXd6',
    },
    {
      id: 2,
      platform: 'youtube',
      thumbnail: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800&q=80',
      title: 'Hip Hop Workshop Highlights',
      url: 'https://youtube.com',
    },
    {
      id: 3,
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=800&q=80',
      title: 'Ballet Training Session',
      url: 'https://instagram.com',
    },
    {
      id: 4,
      platform: 'youtube',
      thumbnail: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
      title: 'Annual Dance Competition',
      url: 'https://youtube.com',
    },
    {
      id: 5,
      platform: 'instagram',
      thumbnail: 'https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?w=800&q=80',
      title: 'Freestyle Dance Battle',
      url: 'https://instagram.com',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            Watch Us Move
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Check out our latest performances and highlights from Instagram and YouTube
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
            {videos.map((video) => (
              <CarouselItem key={video.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                    {/* Thumbnail */}
                    <div className="relative aspect-[9/16] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Play Overlay */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          {video.platform === 'youtube' ? (
                            <Youtube className="text-red-600" size={32} />
                          ) : (
                            <Instagram className="text-pink-600" size={32} />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="p-4">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center mt-2 text-sm text-muted-foreground">
                        {video.platform === 'youtube' ? (
                          <>
                            <Youtube size={16} className="mr-2" />
                            YouTube
                          </>
                        ) : (
                          <>
                            <Instagram size={16} className="mr-2" />
                            Instagram
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default VideoCarousel;
