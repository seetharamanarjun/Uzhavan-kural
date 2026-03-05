import { Phone, Mic, Camera, Volume2, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Give a Missed Call",
    description:
      "Dial our helpline number from any phone. You will receive a callback within seconds.",
    color: "bg-primary",
  },
  {
    icon: Mic,
    number: "02",
    title: "Speak Your Query",
    description:
      "Describe your farming problem or ask questions in Tamil. Our system understands natural speech.",
    color: "bg-primary",
  },
  {
    icon: Camera,
    number: "03",
    title: "Upload Crop Image",
    description:
      "For disease identification, upload a photo of the affected crop through our mobile app.",
    color: "bg-primary",
  },
  {
    icon: Volume2,
    number: "04",
    title: "Receive Voice Guidance",
    description:
      "Get expert advice and treatment recommendations delivered in clear, spoken Tamil.",
    color: "bg-primary",
  },
  {
    icon: CheckCircle,
    number: "05",
    title: "Apply & Succeed",
    description:
      "Follow the guidance to protect your crops and improve your yield. Get follow-up support anytime.",
    color: "bg-primary",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting agricultural guidance has never been easier. Follow these
            simple steps to access expert farming advice.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border" />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className="bg-secondary/50 border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow h-full">
                  {/* Icon Circle */}
                  <div className="relative mx-auto mb-6">
                    <div
                      className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto shadow-lg`}
                    >
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-card border-2 border-primary rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center z-10">
                    <svg
                      className="w-4 h-4 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-primary/5 border border-primary/20 rounded-full px-8 py-4">
            <Phone className="w-6 h-6 text-primary" />
            <div className="text-left">
              <div className="text-sm text-muted-foreground">
                Start now by calling
              </div>
              <div className="text-xl font-bold text-primary">1234-567-890</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
