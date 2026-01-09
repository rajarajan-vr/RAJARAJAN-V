
import React, { useState } from 'react';
import { NAV_LINKS, ICONS } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-slate-900 text-white p-2 rounded">
                <ICONS.Scale />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
                Rajarajan <span className="text-slate-500 font-light">LLM</span>
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors uppercase tracking-widest"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="space-y-1.5">
                <div className="w-6 h-0.5 bg-slate-900"></div>
                <div className="w-6 h-0.5 bg-slate-900"></div>
                <div className="w-6 h-0.5 bg-slate-900"></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-slate-600 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Rajarajan</h3>
            <p className="text-sm leading-relaxed">
              Practicing Advocate transitioned into International Law specialization. 
              Bridging domestic procedural expertise with global legal frameworks.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map(l => (
                <a key={l.label} href={l.href} className="hover:text-white transition-colors">{l.label}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Stay Connected</h4>
            <p className="text-sm mb-4 italic">Advocating for justice at home and across borders.</p>
            <div className="flex space-x-4">
               {/* Placeholder for social icons */}
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">In</div>
               <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 cursor-pointer">Tw</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          &copy; {new Date().getFullYear()} Rajarajan. All rights reserved. Professional Legal Portfolio.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
