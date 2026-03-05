import Image from "next/image";
import { Mic, Camera, Phone, MessageSquare } from "lucide-react";

const innovations = [
  {
    icon: Mic,
    title: "Voice-Based Advisory",
    description:
      "Speak your farming queries in Tamil and receive expert guidance through voice responses. No typing or reading required.",
    highlight: "100% Voice Interaction",
  },
  {
    icon: Camera,
    title: "AI Disease Detection",
    description:
      "Simply upload or capture an image of your diseased crop. Our AI instantly identifies the disease and provides treatment recommendations.",
    highlight: "Instant Analysis",
  },
  {
    icon: Phone,
    title: "Missed Call System",
    description:
      "Give a missed call from any basic phone. Our system calls you back with relevant farming advice and seasonal guidance.",
    highlight: "Works on Any Phone",
  },
  {
    icon: MessageSquare,
    title: "Interactive Voice Response",
    description:
      "Navigate through agricultural information using simple voice commands. Get weather updates, market prices, and crop calendars.",
    highlight: "IVR Technology",
  },
];

export function InnovationSection() {
  return (
    <section id="innovation" className="py-20 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Innovation
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Technology That Speaks Your Language
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Combining artificial intelligence with voice technology to create an
            inclusive agricultural solution for every farmer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/crop-inspection.jpg"
                alt="Farmer using smartphone for crop disease detection"
                width={600}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-4 shadow-lg">
              <div className="text-3xl font-bold">AI</div>
              <div className="text-sm">Powered</div>
            </div>
          </div>

          {/* Innovation Cards */}
          <div className="order-1 lg:order-2 grid gap-6">
            {innovations.map((item, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary/30"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {item.highlight}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
