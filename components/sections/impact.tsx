import Image from "next/image";
import { TrendingUp, Users, Leaf, Heart } from "lucide-react";

const impacts = [
  {
    icon: TrendingUp,
    title: "Increased Yield",
    description:
      "Early disease detection and expert guidance help farmers protect their crops and improve overall yield.",
    stat: "30%",
    statLabel: "Potential Increase",
  },
  {
    icon: Users,
    title: "Inclusive Access",
    description:
      "Illiterate farmers and those without smartphones can now access modern agricultural technology.",
    stat: "100%",
    statLabel: "Accessibility",
  },
  {
    icon: Leaf,
    title: "Sustainable Farming",
    description:
      "Precise guidance reduces overuse of pesticides and promotes environmentally friendly practices.",
    stat: "40%",
    statLabel: "Less Chemical Use",
  },
  {
    icon: Heart,
    title: "Improved Livelihoods",
    description:
      "Better crop health translates to better income and improved quality of life for farming families.",
    stat: "5.8M",
    statLabel: "Families Benefited",
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Creating Change
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Social Impact
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering Tamil Nadu's farming community with technology that
            understands their needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Impact Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {impacts.map((impact, index) => (
              <div
                key={index}
                className="bg-secondary/50 border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <impact.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="mb-3">
                  <span className="text-3xl font-bold text-primary">
                    {impact.stat}
                  </span>
                  <span className="text-sm text-muted-foreground ml-2">
                    {impact.statLabel}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {impact.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {impact.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/farmer-community.jpg"
                alt="Tamil Nadu farming community"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Quote Card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-xl p-6 max-w-xs border border-border">
              <p className="text-foreground italic mb-3">
                "For the first time, I can get expert advice in my own language
                without needing help from my children."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Farmer Testimonial
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Thanjavur District
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
