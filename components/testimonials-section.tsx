"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"
import { useState, useEffect } from "react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Mom of Emma (5) and Jake (8)",
    content:
      "Dr. Sarah is absolutely wonderful! My kids actually look forward to their checkups now. She has such a warm, caring approach that puts both children and parents at ease.",
    rating: 5,
    avatar: "/happy-mother-with-warm-smile.png",
    color: "bg-primary/10",
  },
  {
    name: "Michael Chen",
    role: "Dad of Lily (3)",
    content:
      "The best pediatrician we've ever had! Dr. Sarah took the time to explain everything and made Lily feel so comfortable. The office is bright and cheerful too!",
    rating: 5,
    avatar: "/smiling-father-with-glasses.png",
    color: "bg-secondary/50",
  },
  {
    name: "Jennifer Rodriguez",
    role: "Mom of twins Alex & Maya (6)",
    content:
      "Dr. Sarah has been caring for my twins since they were babies. Her expertise and genuine care for children is evident in everything she does. Highly recommend!",
    rating: 5,
    avatar: "/happy-latina-mother-smiling.png",
    color: "bg-accent/50",
  },
  {
    name: "David Thompson",
    role: "Dad of Sophie (4) and Ben (7)",
    content:
      "Amazing experience every time! Dr. Sarah makes medical visits fun and educational. My kids have learned so much about staying healthy thanks to her.",
    rating: 5,
    avatar: "/friendly-father-with-beard-smiling.png",
    color: "bg-primary/10",
  },
  {
    name: "Lisa Park",
    role: "Mom of Ryan (2)",
    content:
      "Dr. Sarah's patience and expertise with toddlers is incredible. Ryan was so fussy during his first visit, but she handled it perfectly. We're so grateful!",
    rating: 5,
    avatar: "/asian-mother-with-kind-smile.png",
    color: "bg-secondary/50",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="testimonials" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="animate-twinkle">
              <Star className="w-12 h-12 text-primary fill-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">What Parents Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real stories from families who trust KiddoCare with their children's health
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Featured Testimonial */}
          <Card
            className={`${testimonials[currentIndex].color} border-2 border-primary/20 mb-12 relative overflow-hidden`}
          >
            <CardContent className="p-8 md:p-12">
              <div className="absolute top-4 right-4 opacity-20">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <Avatar className="w-20 h-20 border-4 border-primary/20">
                  <AvatarImage
                    src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                  />
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    {testimonials[currentIndex].name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                    ))}
                  </div>

                  <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-4 italic">
                    "{testimonials[currentIndex].content}"
                  </blockquote>

                  <div>
                    <div className="font-semibold text-foreground text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonial Navigation Dots */}
          <div className="flex justify-center space-x-2 mb-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary scale-125"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>

          {/* Additional Testimonials Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((testimonial, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                        ))}
                      </div>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-3">
                        "{testimonial.content}"
                      </p>

                      <div>
                        <div className="font-medium text-foreground text-sm">{testimonial.name}</div>
                        <div className="text-muted-foreground text-xs">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
