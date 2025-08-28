import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, Shield, Heart, Baby, Activity, Smile, Star, Thermometer } from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Well-Child Checkups",
    description: "Regular health screenings to ensure your child is growing and developing properly",
    color: "bg-primary/10 text-primary",
    features: ["Growth monitoring", "Developmental assessments", "Health screenings"],
  },
  {
    icon: Shield,
    title: "Vaccinations",
    description: "Complete immunization services to protect your child from preventable diseases",
    color: "bg-secondary/50 text-secondary-foreground",
    features: ["Routine vaccines", "Travel vaccines", "Catch-up schedules"],
  },
  {
    icon: Thermometer,
    title: "Sick Visits",
    description: "Prompt care for when your little one isn't feeling their best",
    color: "bg-accent/50 text-accent-foreground",
    features: ["Same-day appointments", "Urgent care", "Follow-up visits"],
  },
  {
    icon: Baby,
    title: "Newborn Care",
    description: "Specialized care for your newest family member during their first months",
    color: "bg-primary/10 text-primary",
    features: ["Newborn exams", "Feeding support", "Sleep guidance"],
  },
  {
    icon: Activity,
    title: "Developmental Screening",
    description: "Early detection and support for developmental milestones and concerns",
    color: "bg-secondary/50 text-secondary-foreground",
    features: ["Milestone tracking", "Early intervention", "Behavioral support"],
  },
  {
    icon: Heart,
    title: "Nutrition Counseling",
    description: "Guidance on healthy eating habits and addressing feeding challenges",
    color: "bg-accent/50 text-accent-foreground",
    features: ["Meal planning", "Allergy management", "Growth optimization"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="animate-bounce-gentle">
              <Star className="w-12 h-12 text-primary fill-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive pediatric care designed with your child's comfort and health in mind
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-primary/20"
            >
              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 rounded-full ${service.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-muted-foreground flex items-center justify-center">
                      <Smile className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4">
            Schedule Your Visit Today
          </Button>
        </div>
      </div>
    </section>
  )
}
