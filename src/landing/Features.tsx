import { Brain, Users, Activity, MessageSquare, Shield, Globe } from "lucide-react";

const features = [
  {
    title: "AI-Powered Analytics",
    description: "Deep insights into behavioral patterns using state-of-the-art machine learning models.",
    icon: Brain,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Community Support",
    description: "Connect with families and experts in a safe, moderated community environment.",
    icon: Users,
    color: "text-spectrum-primary",
    bg: "bg-spectrum-primary/10"
  },
  {
    title: "Therapist Verification",
    description: "Access a verified network of qualified therapists and healthcare professionals.",
    icon: Shield,
    color: "text-green-500",
    bg: "bg-green-50"
  },
  {
    title: "Progress Tracking",
    description: "Visualized progress reports and activity tracking to monitor development goals.",
    icon: Activity,
    color: "text-orange-500",
    bg: "bg-orange-50"
  },
  {
    title: "Resource Hub",
    description: "A curated library of articles, videos, and tools tailored for individual needs.",
    icon: Globe,
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    title: "Secure Communication",
    description: "Encrypted messaging and data protection following global healthcare standards.",
    icon: MessageSquare,
    color: "text-red-500",
    bg: "bg-red-50"
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Everything you need for comprehensive care
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform provides integrated solutions designed specifically for the autism community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-8 rounded-3xl bg-white border border-gray-100 hover:border-spectrum-primary/20 hover:shadow-xl hover:shadow-spectrum-primary/5 transition-all group"
            >
              <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
