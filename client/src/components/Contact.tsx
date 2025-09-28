import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import paymentQR from "@assets/IMG_2557_1759079760286.jpg"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    console.log(`Form field ${name} updated:`, value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    toast({
      title: "Message Sent!",
      description: "Thank you for your inquiry. We'll get back to you soon.",
    })
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["Basement of Patanjali Store, Old Busstand Gali", "opp. D.R.D.A, Huda Market, DC Colony, Jind, Haryana 126102"]
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 94166 77234", "Available 24/7"]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@elitelibrary.com", "support@elitelibrary.com"]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Hours",
      details: ["Open 24/7", "Round the clock service"]
    }
  ]

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-description">
            Ready to join Elite Library? Contact us for membership inquiries or schedule a visit
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover-elevate">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="text-accent" data-testid={`icon-contact-${index}`}>
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2" data-testid={`text-contact-title-${index}`}>
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIndex) => (
                          <p 
                            key={detailIndex} 
                            className="text-muted-foreground text-sm"
                            data-testid={`text-contact-detail-${index}-${detailIndex}`}
                          >
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Payment QR Code */}
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="text-center" data-testid="text-payment-title">
                  Quick Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="max-w-xs mx-auto">
                  <img
                    src={paymentQR}
                    alt="Payment QR Code"
                    className="w-full h-auto rounded-lg"
                    data-testid="img-payment-qr"
                  />
                  <p className="text-sm text-muted-foreground mt-4" data-testid="text-payment-description">
                    Scan to pay using any UPI app
                  </p>
                  <p className="text-xs text-muted-foreground mt-2" data-testid="text-payment-id">
                    UPI ID: cajindashok@okicici
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle data-testid="text-form-title">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>
                
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  data-testid="input-phone"
                />
                
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  data-testid="textarea-message"
                />
                
                <Button 
                  type="submit" 
                  className="w-full"
                  data-testid="button-submit"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}