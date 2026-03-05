import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Mic, ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-farmer.jpg"
          alt="Tamil Nadu farmer in paddy field"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary-foreground">
              Government of Tamil Nadu Initiative
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-card leading-tight mb-6 text-balance">
            Uzhavan Kural
          </h1>
          <p className="text-xl sm:text-2xl text-card/90 mb-4 font-medium">
            Voice of the Farmer
          </p>
          <p className="text-lg text-card/80 mb-8 max-w-xl leading-relaxed">
            A voice-based smart agriculture solution designed for Tamil Nadu
            farmers. Get crop disease identification and expert guidance in
            spoken Tamil — no reading, no typing required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-base px-8" asChild>
              <Link href="#contact">
                <Mic className="w-5 h-5 mr-2" />
                Request Demo
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 bg-card/10 border-card/30 text-card hover:bg-card/20 hover:text-card"
              asChild
            >
              <Link href="#how-it-works">
                Learn How It Works
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            <div className="text-center">
              <div className="text-3xl font-bold text-card">100%</div>
              <div className="text-sm text-card/70">Voice-Based</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-card">Tamil</div>
              <div className="text-sm text-card/70">Native Language</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-card">24/7</div>
              <div className="text-sm text-card/70">Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Helpline Card */}
      <div className="hidden lg:block absolute bottom-12 right-12 z-10">
        <div className="bg-card rounded-lg shadow-xl p-6 max-w-xs">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">
                Missed Call Service
              </div>
              <div className="text-lg font-bold text-foreground">
                1234-567-890
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Give a missed call and receive farming advice in Tamil
          </p>
        </div>
      </div>
    </section>
  );
}
