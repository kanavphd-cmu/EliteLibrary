import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Lightbulb, Target } from "lucide-react"

export default function About() {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-accent" />,
      title: "Focused Study Environment",
      description: "Quiet, distraction-free spaces designed to enhance concentration and productivity."
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Community Learning",
      description: "Connect with like-minded individuals in a collaborative educational atmosphere."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-accent" />,
      title: "Modern Facilities",
      description: "State-of-the-art amenities including comfortable seating, proper lighting, and AC."
    },
    {
      icon: <Target className="w-8 h-8 text-accent" />,
      title: "Goal-Oriented",
      description: "Structured environment that helps you achieve your academic and professional goals."
    }
  ]

  return (
    <section id="about" className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-about-title">
            About Elite Library
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-description">
            Elite Library is more than just a study space - it's a community of learners dedicated to excellence. 
            Our premium co-reading environment is designed to foster productivity, collaboration, and academic success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover-elevate">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4" data-testid={`icon-feature-${index}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4" data-testid="text-mission-title">
              Our Mission
            </h3>
            <p className="text-muted-foreground mb-4" data-testid="text-mission-description">
              At Elite Library, we believe that the right environment can transform your learning experience. 
              We provide premium co-reading spaces where students and professionals can focus, collaborate, and excel.
            </p>
            <p className="text-muted-foreground" data-testid="text-mission-vision">
              Our vision is to create a network of elite learning spaces across India, starting with Jind and expanding 
              to serve learners everywhere with world-class facilities and a supportive community.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-members">
                500+
              </div>
              <div className="text-sm text-muted-foreground" data-testid="text-stat-members-label">
                Active Members
              </div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-hours">
                10k+
              </div>
              <div className="text-sm text-muted-foreground" data-testid="text-stat-hours-label">
                Study Hours
              </div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-success">
                95%
              </div>
              <div className="text-sm text-muted-foreground" data-testid="text-stat-success-label">
                Success Rate
              </div>
            </Card>
            <Card className="p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-satisfaction">
                4.9/5
              </div>
              <div className="text-sm text-muted-foreground" data-testid="text-stat-satisfaction-label">
                Satisfaction
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}