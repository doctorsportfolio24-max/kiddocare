import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Award, Users, Clock } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Meet Dr. Sarah Johnson</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            A passionate pediatrician dedicated to making healthcare fun and comfortable for children
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Card className="bg-card border-2 border-primary/20 overflow-hidden">
              <CardContent className="p-0">
                <img
                  src="/professional-pediatrician-in-white-coat-with-child.png"
                  alt="Dr. Sarah in her colorful pediatric office"
                  className="w-full h-[500px] object-cover"
                />
              </CardContent>
            </Card>
            <div className="absolute -top-4 -right-4 animate-twinkle">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-accent-foreground" />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">About Me</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Hi there! I'm Dr. Sarah, and I absolutely love being a pediatrician! For the past 15 years, I've had the
                joy of caring for children from newborns to teenagers, making sure they grow up healthy and happy.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                My approach is simple: make healthcare fun, comfortable, and stress-free for both kids and parents.
                Every child deserves to feel safe and cared for during their medical visits.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-secondary/50 border-secondary">
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Families</div>
                </CardContent>
              </Card>
              <Card className="bg-accent/50 border-accent">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">15</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Specializations</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Award className="w-3 h-3 mr-1" />
                  Pediatric Care
                </Badge>
                <Badge variant="secondary" className="bg-secondary/50 text-secondary-foreground">
                  Vaccinations
                </Badge>
                <Badge variant="secondary" className="bg-accent/50 text-accent-foreground">
                  Child Development
                </Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  Preventive Care
                </Badge>
                <Badge variant="secondary" className="bg-secondary/50 text-secondary-foreground">
                  Nutrition Counseling
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
