export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-spectrum-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">SpectrumCare</span>
            </div>
            <p className="text-gray-500 max-w-sm mb-6">
              Dedicated to improving the lives of individuals with autism through technology, community, and expert support.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-spectrum-primary">Dashboard</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">Mobile App</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">API</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">Security</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-spectrum-primary">About Us</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">Careers</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">Contact</a></li>
              <li><a href="#" className="hover:text-spectrum-primary">Privacy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} SpectrumCare. All rights reserved.
          </p>
          <div className="flex gap-6">
            {/* Social icons can go here */}
            <span className="text-sm text-gray-400 hover:text-spectrum-primary cursor-pointer transition-colors">Twitter</span>
            <span className="text-sm text-gray-400 hover:text-spectrum-primary cursor-pointer transition-colors">LinkedIn</span>
            <span className="text-sm text-gray-400 hover:text-spectrum-primary cursor-pointer transition-colors">Facebook</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
