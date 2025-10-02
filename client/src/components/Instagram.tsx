import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Instagram as InstagramIcon } from "lucide-react"
import { useEffect } from "react"

export default function Instagram() {
  useEffect(() => {
    // Check if script is already loaded
    const existingScript = document.querySelector('script[src="https://www.instagram.com/embed.js"]')
    
    if (existingScript) {
      // Script already exists, just process embeds
      if (window.instgrm) {
        window.instgrm.Embeds.process()
      }
    } else {
      // Load Instagram embed script
      const script = document.createElement('script')
      script.src = 'https://www.instagram.com/embed.js'
      script.async = true
      
      script.onload = () => {
        // Process embeds after script loads
        if (window.instgrm) {
          window.instgrm.Embeds.process()
        }
      }
      
      document.body.appendChild(script)
    }
  }, [])

  const handleVisitInstagram = () => {
    console.log('Opening Instagram profile')
    window.open('https://www.instagram.com/elitelibraryjind/', '_blank')
  }

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <InstagramIcon className="w-10 h-10 text-accent" />
            <h2 className="text-4xl font-bold text-foreground" data-testid="text-instagram-title">
              Follow Us on Instagram
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-instagram-description">
            Stay updated with the latest from Elite Library. See our facilities, student success stories, and daily updates.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Instagram Embed */}
          <Card className="p-6 flex items-center justify-center bg-white">
            <blockquote 
              className="instagram-media" 
              data-instgrm-permalink="https://www.instagram.com/p/DOAIkITjMqd/"
              data-instgrm-version="14"
              style={{
                background: '#FFF',
                border: 0,
                borderRadius: '3px',
                boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
                margin: '1px',
                maxWidth: '540px',
                minWidth: '326px',
                padding: 0,
                width: 'calc(100% - 2px)'
              }}
              data-testid="embed-instagram-reel"
            >
              <a href="https://www.instagram.com/p/DOAIkITjMqd/" target="_blank" rel="noopener noreferrer">
                View this post on Instagram
              </a>
            </blockquote>
          </Card>

          {/* Call to Action */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold" data-testid="text-cta-title">
              Join Our Community
            </h3>
            <p className="text-muted-foreground text-lg" data-testid="text-cta-description">
              Follow @elitelibraryjind on Instagram for:
            </p>
            <ul className="space-y-3">
              {[
                "Daily facility updates and tours",
                "Student testimonials and success stories",
                "Special offers and announcements",
                "Study tips and motivation",
                "Behind-the-scenes content"
              ].map((item, index) => (
                <li key={index} className="flex items-start space-x-3" data-testid={`text-benefit-${index}`}>
                  <InstagramIcon className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Button 
              onClick={handleVisitInstagram}
              className="w-full sm:w-auto"
              size="lg"
              data-testid="button-visit-instagram"
            >
              <InstagramIcon className="w-5 h-5 mr-2" />
              Visit Our Instagram
            </Button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground" data-testid="text-instagram-handle">
            Follow us <a 
              href="https://www.instagram.com/elitelibraryjind/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
              data-testid="link-instagram-handle"
            >
              @elitelibraryjind
            </a> for daily updates
          </p>
        </div>
      </div>
    </section>
  )
}

// Extend window type for Instagram embed
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}