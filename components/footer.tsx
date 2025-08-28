import { Heart, Phone, Mail, MapPin, Star } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center animate-bounce-gentle">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">KiddoCare</h3>
                <p className="text-sm text-muted-foreground">Pediatric Excellence</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Providing compassionate, expert pediatric care with a smile. Your child's health and happiness are our top
              priorities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <nav className="space-y-2">
              <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors">
                About Dr. Sarah
              </a>
              <a href="#services" className="block text-muted-foreground hover:text-primary transition-colors">
                Our Services
              </a>
              <a href="#blog" className="block text-muted-foreground hover:text-primary transition-colors">
                Health Tips Blog
              </a>
              <a href="#testimonials" className="block text-muted-foreground hover:text-primary transition-colors">
                Parent Reviews
              </a>
              <a href="#booking" className="block text-muted-foreground hover:text-primary transition-colors">
                Book Appointment
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">(555) 123-KIDS</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">hello@kiddocare.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-muted-foreground">
                  <div>123 Rainbow Street</div>
                  <div>Sunshine City, SC 12345</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-muted-foreground text-sm">© 2024 KiddoCare Pediatrics. All rights reserved.</div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-primary fill-primary" />
              ))}
              <span className="text-sm text-muted-foreground ml-2">5.0 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
