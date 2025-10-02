import { Button } from "@/components/ui/button"
import eliteLibraryLogo from "@assets/elite_library_logo-final_1759079770624.webp"
import heroImage from "@assets/IMG_2542_1759079760285.jpg"

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    console.log(`Scrolling to ${sectionId}`)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <img 
          src={eliteLibraryLogo} 
          alt="Elite Library Logo" 
          className="w-32 h-32 mx-auto mb-8 rounded-full"
          style={{ mixBlendMode: 'multiply' }}
          data-testid="logo-hero"
        />
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
          Elite Library
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-gray-200" data-testid="text-hero-subtitle">
          Be a Reader, Be a Leader - The Elite Way
        </p>
        
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-300" data-testid="text-hero-description">
          Experience premium co-reading spaces designed for productivity, learning, and academic excellence in Jind.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-white px-8 py-3"
            onClick={() => scrollToSection('locations')}
            data-testid="button-visit-us"
          >
            Visit Our Library
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-primary backdrop-blur-sm bg-white/10 px-8 py-3"
            onClick={() => scrollToSection('pricing')}
            data-testid="button-pricing"
          >
            View Pricing
          </Button>
        </div>
      </div>
    </section>
  )
}