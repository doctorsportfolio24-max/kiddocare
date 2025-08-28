import { Button } from "@/components/ui/button"
import { Star, Heart, Smile } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-accent/20 to-secondary/20 relative">
      <div className="container mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-32 h-32 bg-card rounded-full flex items-center justify-center border-4 border-primary/20">
                <img
                  src="/friendly-female-pediatrician-with-stethoscope-smil.png"
                  alt="Dr. Sarah Johnson"
                  className="w-28 h-28 rounded-full object-cover"
                />
              </div>
              <div className="absolute -top-2 -right-2 animate-twinkle">
                <Star className="w-8 h-8 text-accent fill-accent" />
              </div>
              <div className="absolute -bottom-2 -left-2 animate-float">
                <Heart className="w-6 h-6 text-primary fill-primary" />
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Welcome to <span className="text-primary">KiddoCare</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
            Where little smiles meet expert care! 🌟
            <br />
            Dr. Sarah Johnson brings 15 years of pediatric excellence to your family.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
              <Smile className="w-5 h-5 mr-2" />
              Book Your Visit
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Learn More About Me
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 animate-float">
        <div className="w-4 h-4 bg-secondary rounded-full"></div>
      </div>
      <div className="absolute top-20 right-20 animate-twinkle">
        <Star className="w-6 h-6 text-accent fill-accent" />
      </div>
      <div className="absolute bottom-10 left-20 animate-bounce-gentle">
        <div className="w-3 h-3 bg-primary rounded-full"></div>
      </div>
    </section>
  )
}
