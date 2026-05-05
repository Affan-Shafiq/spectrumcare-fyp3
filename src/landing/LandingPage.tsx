import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Features } from "./Features";
import { Footer } from "./Footer";
import "./landing.css";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-spectrum-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Features />
        
        {/* Call to Action Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[3rem] bg-spectrum-primary p-12 lg:p-20 overflow-hidden text-center">
              {/* Decor */}
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-spectrum-secondary/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
                  Ready to transform the care experience?
                </h2>
                <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                  Join thousands of families and professionals already using SpectrumCare to make a difference.
                </p>
                <button className="h-16 px-10 bg-white text-spectrum-primary hover:bg-gray-50 text-lg font-bold rounded-2xl shadow-2xl transition-all hover:scale-105 active:scale-95">
                  Get Started Now — It's Free
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
