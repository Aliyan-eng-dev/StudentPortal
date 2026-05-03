import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 py-6 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Side: Branding */}
        <div className="text-slate-500 text-sm font-medium">
          © {currentYear} <span className="text-blue-600 font-bold">StudentPortal</span>. All rights reserved.
        </div>

        {/* Right Side: Simple Links */}
        <div className="flex gap-6 text-sm text-slate-400">
          <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-blue-500 transition-colors">Support</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;