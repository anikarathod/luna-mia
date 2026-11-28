import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/custom", label: "Custom Hampers" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when the menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-champagne/20">
        <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-chocolate p-2 -ml-2 z-50 relative" 
            onClick={() => setOpen(!open)} 
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>

          {/* Desktop Links (Left) */}
          <div className="hidden md:flex gap-8 w-1/3">
            {links.slice(0, 3).map((l) => (
              <Link key={l.to} to={l.to} className="text-xs tracking-widest uppercase text-chocolate hover:text-champagne transition-colors duration-300">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Logo (Center) */}
          <Link to="/" className="font-serif text-2xl md:text-3xl tracking-[0.25em] text-chocolate text-center flex-1 md:flex-none">
            LUNA MIA
          </Link>

          {/* Desktop Links (Right) */}
          <div className="hidden md:flex gap-8 w-1/3 justify-end">
            {links.slice(3).map((l) => (
              <Link key={l.to} to={l.to} className="text-xs tracking-widest uppercase text-chocolate hover:text-champagne transition-colors duration-300">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Empty div to balance the mobile flexbox */}
          <div className="w-8 md:hidden"></div>
        </nav>
      </header>

      {/* Mobile Menu Full-Screen Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-espresso/40 backdrop-blur-sm transition-opacity duration-500 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed top-0 left-0 w-[85%] max-w-sm h-full bg-cream z-50 shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:hidden flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-champagne/20 flex justify-between items-center">
          <span className="font-serif text-xl tracking-[0.2em] text-chocolate">LUNA MIA</span>
          <button onClick={() => setOpen(false)} className="p-2 text-chocolate/50 hover:text-chocolate">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col px-8 py-8 gap-6 overflow-y-auto">
          {links.map((l) => (
            <Link 
              key={l.to} 
              to={l.to} 
              className="text-chocolate text-lg font-serif tracking-wider hover:text-champagne transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
        
        <div className="mt-auto p-8 border-t border-champagne/20 text-center">
          <p className="text-xs text-espresso/50 tracking-widest uppercase mb-4">A Little Luxury in Every Gift</p>
        </div>
      </div>
    </>
  );
}