import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const links = [
    { path: '/', label: 'DASHBOARD' },
    { path: '/feedback', label: 'FEEDBACK FORM' },
    { path: '/timeline', label: 'TIMELINE' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#ff4c00] shadow-xl shadow-orange/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-[#002d5b]">
              ANY<span className="text-white">WEB</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4 sm:gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[9px] sm:text-[11px] font-black tracking-widest transition-all py-1 border-b-2 ${
                  location.pathname === link.path 
                    ? 'text-white border-white' 
                    : 'text-[#002d5b] border-transparent hover:text-white hover:border-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action button or secondary items */}
          <div className="hidden md:flex items-center gap-4 border-l border-[#002d5b]/20 pl-6">
            <div className="text-[10px] font-black text-[#002d5b] tracking-widest cursor-pointer hover:text-white transition-colors">
              SUPPORT
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
