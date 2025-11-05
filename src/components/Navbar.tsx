import { Menu, X, Phone, Wrench } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white sticky top-0 z-50 shadow-2xl border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavigate('home')}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 p-3 rounded-xl shadow-xl">
                <Wrench className="h-8 w-8 text-white" />
              </div>
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Pro Line Auto Motors
              </h1>
              <p className="text-xs text-amber-200/80 font-medium tracking-wide">Premium Automotive Excellence</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`text-sm font-semibold transition-all duration-300 relative group ${
                  currentPage === item.id ? 'text-amber-400' : 'text-white hover:text-amber-400'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300 ${
                  currentPage === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}></span>
              </button>
            ))}
            <a
              href="tel:403-848-4006"
              className="relative group overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/50 hover:scale-105"
            >
              <Phone className="h-4 w-4 animate-pulse" />
              <span>403-848-4006</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
          </div>

          <button
            className="md:hidden text-amber-400 hover:text-amber-300 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-amber-500/20">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/30'
                    : 'hover:bg-slate-800 text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:403-848-4006"
              className="block w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 text-center shadow-lg shadow-amber-500/30"
            >
              Call: 403-848-4006
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
