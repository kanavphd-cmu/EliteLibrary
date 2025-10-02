import Navigation from "@/components/Navigation"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Locations from "@/components/Locations"
import Gallery from "@/components/Gallery"
import Instagram from "@/components/Instagram"
import Pricing from "@/components/Pricing"
import Contact from "@/components/Contact"
import { Instagram as InstagramIcon, Facebook } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Locations />
        <Gallery />
        <Instagram />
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
                  Basement of Patanjali Store, DRDA Market, Jind
                </p>
                <p data-testid="text-footer-phone">
                  +91 94166 77234
                </p>
                <p data-testid="text-footer-email">
                  elitelibraryjind@gmail.com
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
          
          <div className="border-t border-gray-600 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-300" data-testid="text-footer-copyright">
                © 2024 Elite Library. All rights reserved.
              </p>
              
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-300">Follow us:</span>
                <a 
                  href="https://www.instagram.com/elitelibraryjind/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent transition-colors"
                  aria-label="Instagram"
                  data-testid="link-instagram"
                >
                  <InstagramIcon size={24} />
                </a>
                <a 
                  href="https://www.facebook.com/p/Elite-Library-Jind-61579023485812/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-accent transition-colors"
                  aria-label="Facebook"
                  data-testid="link-facebook"
                >
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}