import Navigation from "@/components/Navigation"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Locations from "@/components/Locations"
import Gallery from "@/components/Gallery"
import Pricing from "@/components/Pricing"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Locations />
        <Gallery />
        <Pricing />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4" data-testid="text-footer-title">
                Elite Library
              </h3>
              <p className="text-gray-300 text-sm" data-testid="text-footer-tagline">
                Be a Reader, Be a Leader - The Elite Way
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" data-testid="text-footer-contact-title">
                Contact Info
              </h4>
              <div className="space-y-2 text-sm text-gray-300">
                <p data-testid="text-footer-address">
                  Basement of Patanjali Store, Old Busstand Gali, opp. D.R.D.A, Huda Market, DC Colony, Jind, Haryana 126102
                </p>
                <p data-testid="text-footer-phone">
                  +91 94166 77234
                </p>
                <p data-testid="text-footer-email">
                  info@elitelibrary.com
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4" data-testid="text-footer-hours-title">
                Operating Hours
              </h4>
              <div className="text-sm text-gray-300">
                <p data-testid="text-footer-hours">
                  Open 24/7
                </p>
                <p className="text-xs mt-2" data-testid="text-footer-availability">
                  Round the clock service for your convenience
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-300" data-testid="text-footer-copyright">
              © 2024 Elite Library. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}