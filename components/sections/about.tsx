import { AlertTriangle, Lightbulb, Users } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Crop Disease Losses",
    description:
      "Farmers lose up to 30% of their yield annually due to unidentified crop diseases and delayed treatment.",
  },
  {
    icon: Users,
    title: "Limited Access to Experts",
    description:
      "Rural farmers have limited access to agricultural experts and often rely on outdated farming practices.",
  },
  {
    icon: Lightbulb,
    title: "Literacy Barriers",
    description:
      "Many farmers cannot read text-based advisories, making existing digital solutions ineffective.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            About the Initiative
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Understanding the Challenge
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Tamil Nadu's farming community faces critical challenges that
            traditional solutions fail to address effectively.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-secondary/50 border border-border rounded-lg p-8 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <problem.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {problem.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Solution Statement */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                Our Solution
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Uzhavan Kural bridges the gap between technology and rural
                farmers by providing a completely voice-based agricultural
                advisory system. Farmers can speak to the system in Tamil,
                upload images of diseased crops, and receive expert guidance —
                all without reading a single word.
              </p>
              <ul className="space-y-3">
                {[
                  "AI-powered crop disease identification",
                  "Voice guidance in native Tamil language",
                  "Works on basic phones via missed call service",
                  "No literacy or smartphone required",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 bg-primary-foreground rounded-full" />
                    </span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-card rounded-xl shadow-lg p-6 lg:p-8">
                <div className="text-center">
                  <div className="text-6xl lg:text-7xl font-bold text-primary mb-2">
                    70%
                  </div>
                  <p className="text-lg text-muted-foreground">
                    of Tamil Nadu farmers rely on agriculture as their primary
                    livelihood
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-border grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      5.8M+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Farmer Families
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      32+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Districts Covered
                    </div>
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
