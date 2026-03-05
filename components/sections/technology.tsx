import { Brain, Mic2, Phone, Smartphone, Cloud, Database } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Advanced machine learning models trained on thousands of crop disease images for accurate identification.",
    features: ["Image Recognition", "Pattern Analysis", "Disease Classification"],
  },
  {
    icon: Mic2,
    title: "Voice Technology",
    description:
      "Natural language processing optimized for Tamil with support for regional dialects and colloquial speech.",
    features: ["Speech-to-Text", "Text-to-Speech", "Tamil NLP"],
  },
  {
    icon: Phone,
    title: "IVR System",
    description:
      "Interactive Voice Response system enabling farmers to access information through any basic phone.",
    features: ["Toll-Free Access", "Menu Navigation", "Callback Service"],
  },
  {
    icon: Smartphone,
    title: "Mobile Application",
    description:
      "User-friendly app with large buttons and voice-guided interface for smartphone users.",
    features: ["Camera Integration", "Voice Commands", "Offline Mode"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Scalable cloud architecture ensuring reliable service for millions of farmers across Tamil Nadu.",
    features: ["High Availability", "Auto Scaling", "Secure Data"],
  },
  {
    icon: Database,
    title: "Knowledge Base",
    description:
      "Comprehensive agricultural database curated by experts covering crops, diseases, and treatments.",
    features: ["Expert Knowledge", "Regular Updates", "Regional Data"],
  },
];

export function TechnologySection() {
  return (
    <section id="technology" className="py-20 lg:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Behind the Scenes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Technology Stack
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Powered by cutting-edge technology, designed for simplicity and
            reliability.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-primary/30"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <tech.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {tech.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {tech.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {tech.features.map((feature, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Diagram Placeholder */}
        <div className="mt-16 bg-card border border-border rounded-2xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            System Architecture
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <Phone className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="font-semibold text-foreground">User Interface</div>
              <div className="text-sm text-muted-foreground mt-1">
                Phone / App / IVR
              </div>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <Mic2 className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="font-semibold text-foreground">Voice Processing</div>
              <div className="text-sm text-muted-foreground mt-1">
                Tamil NLP Engine
              </div>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <Brain className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="font-semibold text-foreground">AI Engine</div>
              <div className="text-sm text-muted-foreground mt-1">
                Disease Detection
              </div>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
              <Database className="w-10 h-10 text-primary mx-auto mb-3" />
              <div className="font-semibold text-foreground">Knowledge Base</div>
              <div className="text-sm text-muted-foreground mt-1">
                Expert Database
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
