import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

export default function Pricing() {
  const handleContact = () => {
    console.log('Contacting for pricing inquiry')
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const pricingPlans = [
    {
      name: "Daily Pass",
      price: "₹50",
      duration: "per day",
      popular: false,
      features: [
        "8-hour access",
        "Comfortable seating",
        "Free Wi-Fi",
        "Air conditioning",
        "Basic amenities"
      ]
    },
    {
      name: "Half Day Monthly",
      price: "₹600",
      duration: "per month",
      popular: false,
      features: [
        "Half day access daily",
        "Comfortable seating",
        "Free Wi-Fi",
        "Air conditioning",
        "Locker facility",
        "Study materials support"
      ]
    },
    {
      name: "Monthly Plan",
      price: "₹1,000",
      duration: "per month",
      popular: true,
      features: [
        "Unlimited daily access",
        "Reserved seating option",
        "Free Wi-Fi",
        "Air conditioning",
        "Locker facility",
        "Study materials support",
        "Community access"
      ]
    },
    {
      name: "Quarterly Plan",
      price: "₹2,500",
      duration: "3 months",
      popular: false,
      features: [
        "Unlimited daily access",
        "Priority seating",
        "Free Wi-Fi",
        "Air conditioning",
        "Personal locker",
        "Study materials support",
        "Community access",
        "Extended hours access"
      ]
    }
  ]

  return (
    <section id="pricing" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-pricing-title">
            Membership Plans
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-pricing-description">
            Choose the plan that best fits your study needs and schedule
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative hover-elevate ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.popular && (
                <Badge 
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white"
                  data-testid="badge-popular"
                >
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold" data-testid={`text-plan-name-${index}`}>
                  {plan.name}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary" data-testid={`text-plan-price-${index}`}>
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-2" data-testid={`text-plan-duration-${index}`}>
                    {plan.duration}
                  </span>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex} 
                      className="flex items-center space-x-3"
                      data-testid={`text-feature-${index}-${featureIndex}`}
                    >
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={handleContact}
                  data-testid={`button-select-plan-${index}`}
                >
                  {plan.popular ? 'Get Started' : 'Choose Plan'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4" data-testid="text-pricing-note">
            All plans include access to our premium study environment and basic amenities.
          </p>
          <p className="text-sm text-muted-foreground" data-testid="text-pricing-contact">
            Need a custom plan? <button 
              onClick={handleContact}
              className="text-primary hover:underline font-medium"
              data-testid="button-custom-plan"
            >
              Contact us
            </button> for enterprise and group discounts.
          </p>
        </div>
      </div>
    </section>
  )
}