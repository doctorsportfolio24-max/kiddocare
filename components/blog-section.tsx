import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, Heart } from "lucide-react"

const blogPosts = [
  {
    title: "5 Fun Ways to Make Vegetables Exciting for Kids",
    excerpt:
      "Transform mealtime battles into culinary adventures with these creative and nutritious ideas that kids will actually love!",
    category: "Nutrition",
    readTime: "5 min read",
    date: "Dec 15, 2024",
    image: "/colorful-vegetables-arranged-in-fun-shapes-for-kid.png",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Understanding Your Child's Sleep Patterns",
    excerpt:
      "Learn about healthy sleep habits and how to create the perfect bedtime routine for better rest and development.",
    category: "Sleep",
    readTime: "7 min read",
    date: "Dec 12, 2024",
    image: "/peaceful-child-sleeping-with-stuffed-animals-in-co.png",
    color: "bg-secondary/50 text-secondary-foreground",
  },
  {
    title: "Preparing Your Child for Their First Doctor Visit",
    excerpt:
      "Tips and tricks to make medical appointments stress-free and even enjoyable for both you and your little one.",
    category: "Health Tips",
    readTime: "4 min read",
    date: "Dec 10, 2024",
    image: "/happy-child-with-doctor-in-colorful-pediatric-offi.png",
    color: "bg-accent/50 text-accent-foreground",
  },
  {
    title: "Building Strong Immunity in Children",
    excerpt:
      "Natural ways to boost your child's immune system through nutrition, exercise, and healthy lifestyle choices.",
    category: "Wellness",
    readTime: "6 min read",
    date: "Dec 8, 2024",
    image: "/active-children-playing-outdoors-with-fruits-and-h.png",
    color: "bg-primary/10 text-primary",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="animate-float">
              <Heart className="w-12 h-12 text-primary fill-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Child Health Tips</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Expert advice and practical tips to help your child thrive and grow healthy
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={post.color}>{post.category}</Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-center text-sm text-muted-foreground mb-2 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 group/btn">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            View All Health Tips
          </Button>
        </div>
      </div>
    </section>
  )
}
