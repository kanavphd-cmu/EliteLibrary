import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Phone, Calendar } from "lucide-react"

export default function Locations() {
  const handleDirections = () => {
    console.log('Opening Google Maps directions')
    window.open('https://www.google.com/maps/dir/?api=1&destination=29.3127471,76.328026', '_blank')
  }

  const handleCall = () => {
    console.log('Calling library')
    window.open('tel:+919416677234', '_self')
  }

  return (
    <section id="locations" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-locations-title">
            Our Locations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-locations-description">
            Currently serving Jind with plans to expand across the region
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Current Location */}
          <Card className="lg:col-span-2 hover-elevate">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl" data-testid="text-current-location-title">
                  DRDA Market, Jind
                </CardTitle>
                <Badge className="bg-green-100 text-green-800" data-testid="badge-status-open">
                  Open Now
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Google Maps Embed */}
              <div className="aspect-video rounded-lg overflow-hidden" data-testid="map-current-location">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.835!2d76.328026!3d29.3127471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391205f4aadb5cd5%3A0x6ed8cb1f2e13a245!2sElite%20Library%2C%20Jind!5e0!3m2!1sen!2sin!4v1677834502321"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Elite Library DRDA Market Location"
                />
              </div>

              {/* Location Details */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium" data-testid="text-address">
                      Elite Library
                    </p>
                    <p className="text-muted-foreground text-sm" data-testid="text-address-detail">
                      Basement of Patanjali Store, Old Busstand Gali, 
                      opp. D.R.D.A, Huda Market, DC Colony, Jind, Haryana 126102
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <div>
                    <p className="font-medium" data-testid="text-hours">
                      Open 24/7
                    </p>
                    <p className="text-muted-foreground text-sm" data-testid="text-hours-detail">
                      Available round the clock for your convenience
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-accent" />
                  <div>
                    <p className="font-medium" data-testid="text-phone">
                      +91 94166 77234
                    </p>
                    <p className="text-muted-foreground text-sm" data-testid="text-phone-detail">
                      Call for inquiries and bookings
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button 
                  onClick={handleDirections}
                  className="flex-1"
                  data-testid="button-directions"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleCall}
                  data-testid="button-call"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Locations */}
          <div className="space-y-6">
            <Card className="hover-elevate">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg" data-testid="text-upcoming-title-1">
                    District Shopping Complex
                  </CardTitle>
                  <Badge variant="secondary" data-testid="badge-status-upcoming-1">
                    Coming Soon
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-accent mt-0.5" />
                    <p className="text-sm text-muted-foreground" data-testid="text-upcoming-address-1">
                      District Shopping Complex, Jind
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-accent" />
                    <p className="text-sm font-medium" data-testid="text-upcoming-date-1">
                      Opening April 2026
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground" data-testid="text-upcoming-description-1">
                    Premium study spaces with enhanced facilities and modern amenities.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg" data-testid="text-upcoming-title-2">
                    Lucknow Branch
                  </CardTitle>
                  <Badge variant="secondary" data-testid="badge-status-upcoming-2">
                    Coming Soon
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-accent mt-0.5" />
                    <p className="text-sm text-muted-foreground" data-testid="text-upcoming-address-2">
                      Lucknow, Uttar Pradesh
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-accent" />
                    <p className="text-sm font-medium" data-testid="text-upcoming-date-2">
                      Opening April 2026
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground" data-testid="text-upcoming-description-2">
                    Expanding our premium co-reading experience to Uttar Pradesh's capital.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}