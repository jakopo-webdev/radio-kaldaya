import { Link, useLocation } from 'react-router-dom';
import { Radio } from 'lucide-react';
import headerLogo from '../assets/radio-kaldaya-white-header.svg';

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <div className="hidden md:block h-36 w-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C00]">
        <div className="max-w-7xl mx-auto">
          <img
            src={headerLogo}
            alt="Radio Kaldaya"
            className="ml-10 h-52 w-auto"
          />
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#FF6B00]/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 text-[#FF6B00] md:hidden">
              <Radio className="w-6 h-6" />
              <span className="font-bold text-base">Kaldaya</span>
            </div>

            <div className="flex gap-4 ml-auto text-xs md:text-base">
              {[
                { path: '/', label: 'Home' },
                { path: '/storia', label: 'Storia' },
                { path: '/archivio', label: 'Archivio' },
                { path: '/eventi', label: 'Eventi' },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-medium transition-all ${
                    isActive(link.path)
                      ? 'text-[#FF6B00]'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span
                      className="absolute -bottom-[24px] md:-bottom-[20px] left-0 right-0 h-0.5 bg-[#FF6B00]"
                      style={{ boxShadow: '0 0 8px #FF0033' }}
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
}
