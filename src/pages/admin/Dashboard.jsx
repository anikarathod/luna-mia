import { useAuth } from "../../context/AuthContext";
import { useNavigate, Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

export default function Dashboard() {
  const { signOut, session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    enquiries: 0,
    lowStock: 0
  });

  useEffect(() => {
    async function fetchStats() {
      const { count: pCount } = await supabase.from("products").select("*", { count: 'exact', head: true });
      const { count: cCount } = await supabase.from("categories").select("*", { count: 'exact', head: true });
      const { count: eCount } = await supabase.from("enquiries").select("*", { count: 'exact', head: true }).eq("status", "new");
      const { count: oosCount } = await supabase.from("products").select("*", { count: 'exact', head: true }).eq("available", false);

      setStats({
        products: pCount || 0,
        categories: cCount || 0,
        enquiries: eCount || 0,
        lowStock: oosCount || 0
      });
    }
    fetchStats();
  }, [location.pathname]);

  async function handleSignOut() {
    await signOut();
    navigate("/admin/login");
  }

  const links = [
    { to: "/admin", label: "Overview", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { to: "/admin/analytics", label: "Analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
    { to: "/admin/products", label: "Products", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
    { to: "/admin/categories", label: "Categories", icon: "M4 6h16M4 10h16M4 14h16M4 18h16" },
    { to: "/admin/festive", label: "Festive Banner", icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" },
    { to: "/admin/homepage", label: "Homepage", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { to: "/admin/gallery", label: "Gallery", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { to: "/admin/enquiries", label: "Enquiries", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  ];

  const SidebarContent = () => (
    <>
      <div className="text-center mb-8">
        <h1 className="font-serif text-2xl tracking-[0.2em] text-chocolate">LUNA MIA</h1>
        <p className="text-[10px] text-champagne tracking-widest uppercase mt-1">Admin Portal</p>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
              location.pathname === l.to
                ? "bg-chocolate text-cream shadow-md"
                : "text-espresso/70 hover:bg-beige/40 hover:text-chocolate"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 flex-shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d={l.icon} />
            </svg>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="pt-6 border-t border-beige mt-6">
        <p className="text-xs text-espresso/50 mb-4 truncate">{session?.user?.email}</p>
        <Link to="/" className="block text-center border border-chocolate text-chocolate rounded-full py-2 mb-2 text-xs hover:bg-chocolate hover:text-cream transition-colors">View Live Site</Link>
        <button onClick={handleSignOut} className="w-full bg-espresso text-cream rounded-full py-2 text-xs hover:bg-red-900 transition-colors">Sign Out</button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex font-sans">
      
      <aside className="w-64 bg-white border-r border-beige p-6 flex-col hidden md:flex h-screen sticky top-0 z-20 shadow-sm">
        <SidebarContent />
      </aside>

      <div 
        className={`fixed inset-0 bg-espresso/40 backdrop-blur-sm z-40 transition-opacity md:hidden ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white z-50 p-6 flex flex-col transform transition-transform duration-300 md:hidden shadow-2xl ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <SidebarContent />
      </aside>

      <main className="flex-1 h-screen overflow-y-auto">
        
        <div className="md:hidden bg-white p-4 border-b border-beige flex justify-between items-center sticky top-0 z-30">
          <button onClick={() => setMobileMenuOpen(true)} className="p-2 -ml-2 text-chocolate">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="font-serif text-lg tracking-widest text-chocolate">LUNA MIA</h1>
          <div className="w-8"></div>
        </div>

        {location.pathname === "/admin" ? (
           <div className="p-6 md:p-10 max-w-6xl mx-auto">
            
            <div className="mb-10">
              <h2 className="font-serif text-3xl md:text-4xl text-chocolate mb-2">Dashboard Overview</h2>
              <p className="text-espresso/60 text-sm">Welcome back. Here is what's happening with your store today.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10">
              
              <Link to="/admin/products" className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-beige/50 hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider">Total Products</p>
                  <div className="w-8 h-8 rounded-full bg-champagne/10 flex items-center justify-center group-hover:bg-champagne/20 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="2" className="w-4 h-4"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                  </div>
                </div>
                <p className="font-serif text-4xl text-chocolate">{stats.products}</p>
              </Link>

              <Link to="/admin/categories" className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-beige/50 hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider">Categories</p>
                  <div className="w-8 h-8 rounded-full bg-champagne/10 flex items-center justify-center group-hover:bg-champagne/20 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="2" className="w-4 h-4"><path d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                  </div>
                </div>
                <p className="font-serif text-4xl text-chocolate">{stats.categories}</p>
              </Link>

              <Link to="/admin/enquiries" className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-beige/50 hover:shadow-md transition-shadow group relative overflow-hidden">
                {stats.enquiries > 0 && (
                  <div className="absolute top-4 right-4 bg-rose text-espresso text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {stats.enquiries} New
                  </div>
                )}
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider">Enquiries</p>
                  <div className="w-8 h-8 rounded-full bg-champagne/10 flex items-center justify-center group-hover:bg-champagne/20 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#C6A36A" strokeWidth="2" className="w-4 h-4"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                </div>
                <p className="font-serif text-4xl text-chocolate">{stats.enquiries}</p>
              </Link>

              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-beige/50">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-xs font-semibold text-espresso/50 uppercase tracking-wider">Sold Out</p>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${stats.lowStock > 0 ? 'bg-red-50' : 'bg-gray-50'}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke={stats.lowStock > 0 ? "#ef4444" : "#9ca3af"} strokeWidth="2" className="w-4 h-4"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  </div>
                </div>
                <p className={`font-serif text-4xl ${stats.lowStock > 0 ? 'text-red-500' : 'text-chocolate'}`}>{stats.lowStock}</p>
              </div>

            </div>

            <h3 className="font-serif text-2xl text-chocolate mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/admin/products/new" className="bg-chocolate text-cream p-6 rounded-2xl shadow-md hover:bg-espresso hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group">
                <span className="font-medium tracking-wide">Add a New Product</span>
                <span className="text-2xl group-hover:rotate-90 transition-transform duration-300">+</span>
              </Link>
              <Link to="/admin/homepage" className="bg-white border border-champagne text-chocolate p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-between group">
                <span className="font-medium tracking-wide">Update Homepage Content</span>
                <span className="text-2xl group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
            
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
}