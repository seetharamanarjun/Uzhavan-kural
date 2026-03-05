import {
  Mic,
  Smartphone,
  Globe,
  Shield,
  Clock,
  Languages,
} from "lucide-react";

const usps = [
  {
    icon: Mic,
    title: "Voice-First Design",
    description:
      "Built from the ground up for voice interaction. Speak naturally in Tamil and get spoken responses.",
  },
  {
    icon: Smartphone,
    title: "No Smartphone Required",
    description:
      "Works on any basic phone through our missed call and IVR system. True digital inclusion.",
  },
  {
    icon: Globe,
    title: "Works Offline",
    description:
      "IVR system works in areas with poor internet connectivity. Reach farmers everywhere.",
  },
  {
    icon: Shield,
    title: "Government Backed",
    description:
      "Official initiative ensuring reliable, trustworthy agricultural guidance for all farmers.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Round-the-clock service ensuring farmers get help whenever they need it, day or night.",
  },
  {
    icon: Languages,
    title: "Native Tamil Support",
    description:
      "Complete Tamil language support with regional dialect understanding for natural communication.",
  },
];

export function USPSection() {
  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary-foreground/80 uppercase tracking-wider">
            What Makes Us Different
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary-foreground text-balance">
            Unique Selling Proposition
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Designed with inclusivity at its core, ensuring no farmer is left
            behind in the digital revolution.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {usps.map((usp, index) => (
            <div
              key={index}
              className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-xl p-6 hover:bg-primary-foreground/15 transition-colors"
            >
              <div className="w-12 h-12 bg-primary-foreground/20 rounded-lg flex items-center justify-center mb-4">
                <usp.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-primary-foreground mb-2">
                {usp.title}
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-primary-foreground/10 border border-primary-foreground/20 rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
            Inclusive Technology for Every Farmer
          </h3>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            Whether you own a smartphone or a basic feature phone, whether you
            can read or not, Uzhavan Kural ensures you have access to the best
            agricultural guidance in your native language.
          </p>
        </div>
      </div>
    </section>
  );
}
