"use client"

import { Star, Heart } from "lucide-react"

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Stars */}
      <div className="absolute top-20 left-10 animate-twinkle">
        <Star className="w-4 h-4 text-accent fill-accent opacity-60" />
      </div>
      <div className="absolute top-40 right-20 animate-twinkle delay-1000">
        <Star className="w-3 h-3 text-primary fill-primary opacity-40" />
      </div>
      <div className="absolute top-60 left-1/4 animate-twinkle delay-2000">
        <Star className="w-5 h-5 text-secondary fill-secondary opacity-50" />
      </div>
      <div className="absolute bottom-40 right-10 animate-twinkle delay-500">
        <Star className="w-4 h-4 text-accent fill-accent opacity-60" />
      </div>
      <div className="absolute bottom-60 left-16 animate-twinkle delay-1500">
        <Star className="w-3 h-3 text-primary fill-primary opacity-40" />
      </div>

      {/* Floating Hearts */}
      <div className="absolute top-32 right-1/4 animate-float">
        <Heart className="w-6 h-6 text-primary fill-primary opacity-30" />
      </div>
      <div className="absolute bottom-32 left-1/3 animate-float delay-1000">
        <Heart className="w-4 h-4 text-secondary fill-secondary opacity-40" />
      </div>

      {/* Floating Circles */}
      <div className="absolute top-80 left-20 animate-bounce-gentle">
        <div className="w-3 h-3 bg-accent rounded-full opacity-50"></div>
      </div>
      <div className="absolute bottom-80 right-1/3 animate-bounce-gentle delay-500">
        <div className="w-4 h-4 bg-secondary rounded-full opacity-40"></div>
      </div>
      <div className="absolute top-1/2 right-12 animate-bounce-gentle delay-1000">
        <div className="w-2 h-2 bg-primary rounded-full opacity-60"></div>
      </div>
    </div>
  )
}
