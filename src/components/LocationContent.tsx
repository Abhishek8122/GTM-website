import React from 'react';
import { MapPin, Navigation, Clock, Phone, Mail } from 'lucide-react';

const LocationContent = () => {
  const studioAddress = 'Groove The Moves, Chunnambuthara, Vadakkanthara, Palakkad, Kerala 678012';
  const coordinates = { lat: 10.78543873464721, lng: 76.64416595145333 }; // Sample coordinates (Los Angeles)

  const handleOpenMap = () => {
    const userAgent = navigator.userAgent || navigator.vendor;
    
    // Detect iOS devices
    if (/iPad|iPhone|iPod/.test(userAgent)) {
      // Open in Apple Maps
      window.open(`maps://maps.apple.com/?q=${encodeURIComponent(studioAddress)}`, '_blank');
    } else {
      // Open in Google Maps for Android and Desktop
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studioAddress)}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <MapPin className="w-20 h-20 mx-auto mb-6 text-primary animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-heading animate-in fade-in slide-in-from-bottom-10 duration-1000">
              Find <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Our Studio</span>
            </h1>
            <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
              Visit us and experience the energy of Groove The Moves in person
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border-2 border-border bg-muted">
                {/* Embedded Google Map */}
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d411.9696472347192!2d76.64428068591523!3d10.785412487622622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba86f38e98ce13f%3A0xf73e5cad06f235ed!2sGROOVE%20THE%20MOVES!5e0!3m2!1sen!2sin!4v1767947795767!5m2!1sen!2sin`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location"
                  className="w-full h-full"
                />
              </div>

              {/* Get Directions Button */}
              <button
                onClick={handleOpenMap}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 py-4 rounded-lg font-button font-semibold text-lg transition-all hover:scale-105"
              >
                <Navigation size={20} />
                Get Directions
              </button>
            </div>

            {/* Studio Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading">
                  Visit Our Studio
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  Located in the heart of Studio City, our dance studio features state-of-the-art facilities, 
                  professional flooring, and a welcoming atmosphere. Come visit us and see where the magic happens!
                </p>
              </div>

              {/* Address Card */}
              <div className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2 font-heading">Studio Address</h3>
                    <p className="text-muted-foreground">{studioAddress}</p>
                    <button
                      onClick={handleOpenMap}
                      className="mt-3 text-primary font-semibold hover:underline"
                    >
                      Open in Maps →
                    </button>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-4 font-heading">Studio Hours</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monday - Friday</span>
                        <span className="font-semibold">10:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Saturday</span>
                        <span className="font-semibold">8:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sunday</span>
                        <span className="font-semibold">8:00 AM - 6:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact Cards */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:+91 7559983633"
                  className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:scale-105"
                >
                  <Phone className="text-primary mb-2" size={20} />
                  <div className="text-xs text-muted-foreground mb-1">Call Us</div>
                  <div className="font-semibold text-sm">+91 7559983633</div>
                </a>

                <a
                  href="mailto:groovethemoves1@gmail.com"
                  className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-all hover:scale-105"
                >
                  <Mail className="text-primary mb-2" size={20} />
                  <div className="text-xs text-muted-foreground mb-1">Email Us</div>
                  <div className="font-semibold text-sm break-all">groovethemoves1@gmail.com</div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parking & Accessibility */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-heading text-center">
              Important Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="text-3xl mb-3">🚗</div>
                <h3 className="font-bold text-lg mb-2 font-heading">Parking</h3>
                <p className="text-muted-foreground">
                  Free parking available in the studio lot. Additional street parking on Dance Street and adjacent streets.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="text-3xl mb-3">♿</div>
                <h3 className="font-bold text-lg mb-2 font-heading">Accessibility</h3>
                <p className="text-muted-foreground">
                  Our studio is wheelchair accessible with elevators and ramps available for all floors.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="text-3xl mb-3">🚌</div>
                <h3 className="font-bold text-lg mb-2 font-heading">Public Transit</h3>
                <p className="text-muted-foreground">
                  Easily accessible via bus routes 21, 45, and 67. Metro station is a 10-minute walk away.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="text-3xl mb-3">🏢</div>
                <h3 className="font-bold text-lg mb-2 font-heading">Facilities</h3>
                <p className="text-muted-foreground">
                  Air-conditioned studios, changing rooms, lockers, waiting area, and refreshment counter available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
            Visit Us Today!
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Drop by for a studio tour or book a trial class. We'd love to meet you!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={handleOpenMap}
              className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              <Navigation size={20} />
              Get Directions
            </button>
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 rounded-lg text-lg font-button font-semibold transition-all hover:scale-105"
            >
              <Phone size={20} />
              Call to Schedule
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationContent;
