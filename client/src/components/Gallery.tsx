import { useState } from "react"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

// Import library images
import image1 from "@assets/IMG_2540_1759079760284.jpg"
import image2 from "@assets/IMG_2541_1759079760284.jpg"
import image3 from "@assets/IMG_2542_1759079760285.jpg"
import image4 from "@assets/IMG_2544_1759079760286.jpg"
import image5 from "@assets/IMG_2545_1759079760286.jpg"
import image6 from "@assets/IMG_2556_1759079760286.jpg"

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const images = [
    { src: image1, alt: "Study area with individual desks", description: "Individual study pods with comfortable seating" },
    { src: image2, alt: "Open study space", description: "Spacious study area with natural lighting" },
    { src: image3, alt: "Study halls with wood paneling", description: "Premium study halls with modern design" },
    { src: image4, alt: "Reading area with ambient lighting", description: "Quiet reading spaces with perfect ambiance" },
    { src: image5, alt: "Modern study environment", description: "Clean, modern study environment" },
    { src: image6, alt: "Air-conditioned study space", description: "Climate-controlled comfort for long study sessions" }
  ]

  const openModal = (imageSrc: string) => {
    console.log('Opening image modal')
    setSelectedImage(imageSrc)
  }

  const closeModal = () => {
    console.log('Closing image modal')
    setSelectedImage(null)
  }

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground" data-testid="text-gallery-title">
            Our Gallery
          </h2>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 3000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card 
                  className="overflow-hidden cursor-pointer hover-elevate group"
                  onClick={() => openModal(image.src)}
                  data-testid={`card-gallery-${index}`}
                >
                  <div className="relative">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                      data-testid={`img-gallery-${index}`}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                      <p className="text-white text-sm" data-testid={`text-gallery-description-${index}`}>
                        {image.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        {/* Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
            data-testid="modal-gallery"
          >
            <div className="relative max-w-4xl max-h-[90vh] mx-4">
              <button
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
                data-testid="button-close-modal"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage}
                alt="Gallery image"
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                data-testid="img-modal"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}