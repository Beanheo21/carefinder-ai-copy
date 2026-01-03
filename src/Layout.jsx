import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Heart, Menu, X, Home, Search, AlertTriangle, 
  Building2, Info, Shield, MessageSquare, Phone
} from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', icon: Home },
  { name: 'FindCare', label: 'Find Care', icon: Search },
  { name: 'Emergency', icon: AlertTriangle },
  { name: 'Hospitals', icon: Building2 },
  { name: 'About', icon: Info },
];

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 hidden sm:block">CareGuide</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(item => {
                const isActive = currentPageName === item.name;
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.name)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {item.label || item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <nav className="px-6 py-4 space-y-2">
              {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = currentPageName === item.name;
                return (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.name)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label || item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">CareGuide</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Student-built healthcare guidance for our community. Find the right care, faster.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {['FindCare', 'Emergency', 'Hospitals'].map(page => (
                  <li key={page}>
                    <Link 
                      to={createPageUrl(page)} 
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {page === 'FindCare' ? 'Find Care' : page}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About */}
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2">
                {[
                  { page: 'About', label: 'About Us' },
                  { page: 'Safety', label: 'Safety & Disclaimer' },
                  { page: 'Feedback', label: 'Give Feedback' },
                ].map(item => (
                  <li key={item.page}>
                    <Link 
                      to={createPageUrl(item.page)} 
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Emergency */}
            <div>
              <h3 className="font-semibold mb-4">Emergency</h3>
              <a 
                href="tel:911" 
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call 911
              </a>
              <p className="text-slate-400 text-sm mt-3">
                For life-threatening emergencies
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} CareGuide. A student-built project for community health.
            </p>
            <div className="flex items-center gap-4">
              <Link 
                to={createPageUrl('Safety')} 
                className="text-slate-400 hover:text-white text-sm flex items-center gap-1.5"
              >
                <Shield className="w-4 h-4" />
                Disclaimer
              </Link>
              <Link 
                to={createPageUrl('Feedback')} 
                className="text-slate-400 hover:text-white text-sm flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                Feedback
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}