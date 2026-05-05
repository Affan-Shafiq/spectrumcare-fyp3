import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-spectrum-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-spectrum-primary to-spectrum-secondary">
              SpectrumCare
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-spectrum-primary transition-colors">Features</a>
            <a href="#services" className="hover:text-spectrum-primary transition-colors">Services</a>
            <a href="#about" className="hover:text-spectrum-primary transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-sm font-medium">Log in</Button>
            <Button className="bg-spectrum-primary hover:bg-spectrum-secondary text-white shadow-lg shadow-spectrum-primary/20 transition-all">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
