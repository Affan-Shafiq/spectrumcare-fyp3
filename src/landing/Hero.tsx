import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-spectrum-primary/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-spectrum-secondary/10 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-spectrum-primary/5 border border-spectrum-primary/10 text-spectrum-primary text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in">
          <Sparkles className="w-3 h-3" />
          Revolutionizing Autism Care
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
          Empowering Every <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-spectrum-primary via-spectrum-accent-primary to-spectrum-secondary">
            Spectrum of Potential
          </span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed">
          Comprehensive tools for families, therapists, and communities to support autism journey with data-driven insights and compassionate care.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button className="h-14 px-8 bg-spectrum-primary hover:bg-spectrum-secondary text-white text-lg font-semibold rounded-2xl shadow-xl shadow-spectrum-primary/20 transition-all group">
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" className="h-14 px-8 text-lg font-semibold rounded-2xl border-2 hover:bg-gray-50 transition-colors">
            Book a Demo
          </Button>
        </div>

        {/* Dashboard Preview Placeholder */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
          <div className="rounded-3xl border border-gray-200 bg-white p-2 shadow-2xl overflow-hidden">
            <div className="aspect-[16/9] bg-gray-50 rounded-2xl flex items-center justify-center border border-dashed border-gray-300">
              <span className="text-gray-400 font-medium">Dashboard Preview Placeholder</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
