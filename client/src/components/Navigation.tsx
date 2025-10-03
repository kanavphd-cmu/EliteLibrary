import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import eliteLibraryLogo from "@assets/elite_logo_1759441387794.png"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    console.log(`Navigating to ${sectionId}`)
    setIsMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Location', id: 'locations' },
    { label: 'Pricing', id: 'pricing' }
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center hover:opacity-80 transition-opacity"
            data-testid="button-home"
          >
            <img 
              src={eliteLibraryLogo} 
              alt="Elite Library" 
              className="h-14 w-auto mr-3"
              data-testid="logo-nav"
            />
            <span className="font-bold text-2xl text-primary" data-testid="text-brand-name">
              ELITE LIBRARY
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-700 hover:text-primary transition-colors duration-200 font-medium"
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href="tel:+919416677234"
              className="flex items-center gap-2 text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-md transition-colors"
              data-testid="link-call"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">Call Now</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t py-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors duration-200"
                data-testid={`link-mobile-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <a 
              href="tel:+919416677234"
              className="flex items-center gap-2 text-white bg-primary hover:bg-primary/90 px-4 py-2 mx-4 mt-2 rounded-md transition-colors justify-center"
              data-testid="link-call-mobile"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">Call Now</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}